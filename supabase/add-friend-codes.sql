-- Procrastinote: friend codes
-- Paste this whole file into Supabase > SQL Editor > New query, then press "Run".
-- It is safe to run again.
--
-- Everyone gets a code like K7QM-2XBT. Type a friend's code (or open their invite link) and you're
-- in each other's Friends list straight away. Nobody has to type or see an email address.

-- One code per person. No rules on this table: only the functions below can use it
create table if not exists public.friend_codes (
    user_id uuid primary key references auth.users (id) on delete cascade,
    code text not null unique,
    created_at timestamptz not null default now()
);
alter table public.friend_codes enable row level security;
revoke all on public.friend_codes from anon, authenticated;

-- Wrong codes, so nobody can sit and guess. No rules here either
create table if not exists public.friend_code_attempts (
    user_id uuid not null references auth.users (id) on delete cascade,
    attempted_at timestamptz not null default now()
);
create index if not exists friend_code_attempts_idx on public.friend_code_attempts (user_id, attempted_at);
alter table public.friend_code_attempts enable row level security;
revoke all on public.friend_code_attempts from anon, authenticated;

-- Two people who are friends: one row for both of them
create table if not exists public.friend_links (
    id bigint generated always as identity primary key,
    member_a uuid not null references auth.users (id) on delete cascade,
    member_b uuid not null references auth.users (id) on delete cascade,
    added_by uuid not null references auth.users (id) on delete cascade,
    created_at timestamptz not null default now(),
    unique (member_a, member_b),
    check (member_a < member_b)
);
create index if not exists friend_links_b_idx on public.friend_links (member_b);
alter table public.friend_links enable row level security;
revoke all on public.friend_links from anon, authenticated;
grant select on public.friend_links to authenticated;

-- You can only see your own friendships. Nobody can write here directly: add_friend_by_code does it
drop policy if exists "Users can see their own friendships" on public.friend_links;
create policy "Users can see their own friendships" on public.friend_links
    for select to authenticated
    using (auth.uid() in (member_a, member_b));

-- Your code, made the first time you ask. fresh => true swaps it for a new one (the old one stops working)
create or replace function public.my_friend_code(fresh boolean default false)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
    v_alphabet constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; -- no 0/O or 1/I: easy to read out
    v_bytes bytea;
    v_code text;
    v_byte integer;
begin
    if auth.uid() is null then
        raise exception 'Please log in first.';
    end if;
    select c.code into v_code from public.friend_codes c where c.user_id = auth.uid();
    if v_code is not null and not coalesce(fresh, false) then
        return v_code;
    end if;
    loop
        v_bytes := uuid_send(gen_random_uuid());
        v_code := '';
        foreach v_byte in array array[0, 1, 2, 3, 4, 5, 7, 9] loop -- the bytes of a uuid that are fully random
            v_code := v_code || substr(v_alphabet, 1 + get_byte(v_bytes, v_byte) % 32, 1);
        end loop;
        exit when not exists (select 1 from public.friend_codes c where c.code = v_code);
    end loop;
    insert into public.friend_codes as c (user_id, code) values (auth.uid(), v_code)
    on conflict (user_id) do update
        set code = case when coalesce(fresh, false) then excluded.code else c.code end
    returning c.code into v_code;
    return v_code;
end;
$$;

-- Whose code is this? add => true also makes you friends. No row back means nobody has that code
create or replace function public.add_friend_by_code(friend_code text, add boolean default true)
returns table (id uuid, email text, name text, class text)
language plpgsql
security definer
set search_path = ''
as $$
declare
    v_me uuid := auth.uid();
    v_friend uuid;
begin
    if v_me is null then
        raise exception 'Please log in first.';
    end if;
    if (select count(*) from public.friend_code_attempts a
        where a.user_id = v_me and a.attempted_at > now() - interval '1 hour') >= 10 then
        raise exception 'Too many wrong codes. Try again in an hour.';
    end if;

    select c.user_id into v_friend from public.friend_codes c
    where c.code = upper(regexp_replace(coalesce(friend_code, ''), '[^A-Za-z0-9]', '', 'g'));

    if v_friend is null then
        delete from public.friend_code_attempts a
        where a.user_id = v_me and a.attempted_at < now() - interval '1 day';
        insert into public.friend_code_attempts (user_id) values (v_me);
        return;
    end if;
    if v_friend = v_me then
        raise exception 'That''s your own code. Give it to a friend!';
    end if;

    if add then
        insert into public.friend_links (member_a, member_b, added_by)
        values (least(v_me, v_friend), greatest(v_me, v_friend), v_me)
        on conflict (member_a, member_b) do nothing;
    end if;
    return query select p.id, p.email, p.name, p.class from public.profiles p where p.id = v_friend;
end;
$$;

-- Everyone you're friends with through a code, and whether you added them or they added you
create or replace function public.my_friends()
returns table (id uuid, email text, name text, class text, added_at timestamptz, added_by_me boolean)
language sql
stable
security definer
set search_path = ''
as $$
    select p.id, p.email, p.name, p.class, l.created_at, l.added_by = auth.uid()
    from public.friend_links l
    join public.profiles p on p.id = case when l.member_a = auth.uid() then l.member_b else l.member_a end
    where auth.uid() in (l.member_a, l.member_b);
$$;

revoke execute on function public.my_friend_code(boolean) from public, anon;
revoke execute on function public.add_friend_by_code(text, boolean) from public, anon;
revoke execute on function public.my_friends() from public, anon;
grant execute on function public.my_friend_code(boolean) to authenticated;
grant execute on function public.add_friend_by_code(text, boolean) to authenticated;
grant execute on function public.my_friends() to authenticated;

-- Live updates: when someone adds you, they appear in your list instantly
do $$
begin
    if not exists (
        select 1 from pg_publication_tables
        where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'friend_links'
    ) then
        alter publication supabase_realtime add table public.friend_links;
    end if;
end;
$$;

-- Tells Supabase to notice the new functions straight away
notify pgrst, 'reload schema';
