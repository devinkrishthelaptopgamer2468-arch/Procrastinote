// Learn deeply, Science chapter 9: Light, Reflection and Refraction. How a part is written is explained in learn.js ("Learn deeply").
LearnDeep('science', '9', [
    {
        title: "How light travels, and how we see",
        read: [
            "Switch off the light in a closed room. You see nothing, though everything is still there. So you don't see things just because they exist.",
            ["Think", "What is missing?", "**Light**. Light falls on a thing, bounces off it, and enters your eye. Then you see it."],
            "You can see through glass because light **passes through** it. It is **transparent**.",
            "Hold your hand near a small lamp. The shadow has sharp edges. This tells us that light travels in **straight lines**. We draw that line as a **ray**.",
            ["Example", "Very tiny objects are a surprise. Light **bends around** them a little. This is **diffraction**, and rays can't explain it."],
            "So is light a wave, or a stream of particles? Sometimes it acts like one, and sometimes like the other. The **quantum theory** of today says it is neither only a wave nor only a particle. In this chapter straight rays are enough.",
            ["Check", "A sharp shadow shows that light", ["Is a wave", "Travels in straight lines", "Is very fast", "Has colours"], 1, "If light curved round things easily, shadows would have no sharp edge."]
        ],
        tell: ["How do we see things, and how does light travel?", [
            "We see an object when **light reflected from it** enters our eyes.",
            "A **transparent** medium lets light pass through.",
            "Light seems to travel in **straight lines**, called **rays**. **Sharp shadows** show it.",
            "Light **bends around very small objects**: **diffraction**.",
            "Modern **quantum theory** joins the **wave** and **particle** sides of light."
        ]]
    },
    {
        title: "The two laws, and a flat mirror",
        see: 1,
        read: [
            "A shiny surface sends back most of the light that falls on it. This is **reflection**.",
            ["Words", ["Incident ray", "The ray that comes in"], ["Reflected ray", "The ray that goes back"], ["Normal", "An imaginary line at 90° to the mirror, where the ray hits"]],
            ["List", "The laws of reflection:", "The **angle of incidence** is equal to the **angle of reflection**.", "The incident ray, the normal and the reflected ray all lie in the **same plane**."],
            ["Careful", "Both angles are measured from the **normal**, not from the mirror. If a ray makes 30° with the mirror, the angle of incidence is 60°."],
            "These laws work for **every** reflecting surface, even a curved one.",
            ["List", "The image in a flat (plane) mirror is always:", "**Virtual** and **erect** (upright)", "The **same size** as the object", "**As far behind** the mirror as the object is in front", "**Laterally inverted**: left and right are swapped"],
            ["Think", "Why is AMBULANCE written backwards on the front of an ambulance?", "So that a driver ahead reads it the right way round in the mirror."],
            ["Check", "A ray hits a mirror at 90° to it. What is the angle of incidence?", ["90°", "45°", "0°", "180°"], 2, "It is along the normal, so the angle from the normal is 0°. It goes straight back."]
        ],
        tell: ["State the laws of reflection and describe the image in a plane mirror.", [
            "**Angle of incidence = angle of reflection**, both measured from the **normal**.",
            "**Incident ray, normal and reflected ray** lie in the **same plane**.",
            "These laws work for **all** reflecting surfaces, also **spherical** ones.",
            "Plane mirror image: **virtual, erect, same size**, and **as far behind** as the object is in front.",
            "It is **laterally inverted**."
        ]]
    },
    {
        title: "Curved mirrors: the names you need",
        see: 2,
        read: [
            ["Lab", "Look into a spoon", "Look at your face in the inside of a shiny spoon. Move it away slowly. Then turn it over and look at the back.", "Inside: your face is large when it is very close, and **upside down** when it is further away. Back: always upright and small.", "A surface curved **inwards** and one curved **outwards** make very different images."],
            "A **spherical mirror** is a piece cut from a hollow ball.",
            ["Table", ["Concave mirror", "Convex mirror"], ["Curved **inwards**, like the inside of a spoon", "Bulges **outwards**, like the back of a spoon"], ["Brings light together (converging)", "Spreads light out (diverging)"]],
            ["Words", ["Pole (P)", "The centre of the mirror's surface. It lies **on** the mirror."], ["Centre of curvature (C)", "The centre of the ball the mirror was cut from. It **isn't** part of the mirror. It is in front of a concave mirror, and behind a convex one."], ["Radius of curvature (R)", "The distance **PC**"], ["Principal axis", "The straight line through P and C. It is at 90° to the mirror at P."], ["Aperture", "The **diameter** of the reflecting surface"]],
            "We only use mirrors whose aperture is **much smaller** than R.",
            ["Check", "The centre of curvature of a convex mirror is", ["On the mirror", "In front of it", "Behind it", "At infinity"], 2, "The ball is behind the bulging surface."]
        ],
        tell: ["Explain concave and convex mirrors, and the words pole, C, R, principal axis and aperture.", [
            "**Concave**: reflecting surface curved **inwards**. **Convex**: curved **outwards**.",
            "**Pole (P)**: the centre of the mirror's surface.",
            "**Centre of curvature (C)**: the centre of the sphere. In **front** of a concave mirror, **behind** a convex one.",
            "**Radius of curvature (R)** = PC.",
            "**Principal axis**: the line through P and C, **normal** to the mirror at P.",
            "**Aperture**: the diameter of the reflecting surface."
        ]]
    },
    {
        title: "Focus, and R = 2f",
        see: { kind: 'rays', shape: 'concave mirror', f: 10 },
        read: [
            ["Lab", "Catch the Sun on paper", "Point a concave mirror at the Sun. Hold paper in front of it, and move the paper until you get a small, sharp, bright spot. Never look at the Sun, or into the mirror.", "The spot gets hot. The paper smokes and may catch fire.", "The mirror brings the Sun's **parallel** rays to one point. The spot is an **image of the Sun**."],
            "That point is the **principal focus (F)**. The distance from P to F is the **focal length (f)**.",
            ["Table", ["Mirror", "What rays parallel to the axis do"], ["**Concave**", "Really **meet** at F, in front"], ["**Convex**", "Spread out, and only **seem to come from** F, behind the mirror"]],
            ["Think", "How could you quickly find the focal length of a concave mirror at home?", "Get a sharp image of something **far away**, like a tree, on a wall or paper. The distance from the mirror to the paper is about **f**."],
            ["Equation", "R = 2f", "The focus is halfway between the pole and the centre of curvature."],
            ["Example", "R = 20 cm, so f = 20 ÷ 2 = **10 cm**. A convex mirror with R = 32 cm has f = **+16 cm**."],
            ["Check", "The focal length of a mirror is 15 cm. Its radius of curvature is", ["7.5 cm", "15 cm", "30 cm", "45 cm"], 2, "R = 2f = 30 cm."]
        ],
        tell: ["What is the principal focus of each kind of mirror? How are R and f related?", [
            "**Concave**: rays parallel to the principal axis **meet** at the **principal focus F** after reflection.",
            "**Convex**: they **appear to come from** F, behind the mirror.",
            "**Focal length f** is the distance from P to F.",
            "**R = 2f**: F is midway between P and C.",
            "A sharp image of a **distant object** on paper gives the approximate f."
        ]]
    },
    {
        title: "Four rays you can always draw",
        see: { kind: 'rays', shape: 'concave mirror', f: 10 },
        read: [
            "A candle sends light out in every direction. To find its image, you need only **two** rays that you can follow.",
            ["Order", "Pick any two of these:", "A ray **parallel** to the axis → goes back **through F**.", "A ray **through F** → goes back **parallel** to the axis.", "A ray **through C** → comes **straight back** on itself.", "A ray to the **pole P** → goes back at the **same angle** on the other side of the axis."],
            ["Think", "Why does the ray through C come straight back?", "Every line from the centre of a ball meets its surface at 90°. So the ray falls along the **normal**, and the angle of incidence is 0°."],
            "For a **convex** mirror the rules are the same, but F and C are behind the mirror. So say '**seems to come from F**' and '**going towards F**' or '**towards C**'.",
            "Where the two reflected rays **meet**, there is the image. If they really meet, it is **real**, and you can catch it on a screen. If they only seem to meet when you draw them backwards, it is **virtual**.",
            ["Careful", "Draw arrows on every ray. Use dotted lines behind the mirror, where no light really goes. Marks are given for both."],
            ["Check", "A ray passes through the focus of a concave mirror, then hits it. It goes back", ["Through C", "Parallel to the principal axis", "Along the same path", "Through the pole"], 1, "It is the parallel rule, the other way round."]
        ],
        tell: ["Describe the four rays used in mirror diagrams. What is the difference between a real and a virtual image?", [
            "**Parallel to the axis** → through **F** (or seems to come from F in a convex mirror).",
            "**Through F** → **parallel** to the axis.",
            "**Through C** → back along the **same path**, because it falls along the **normal**.",
            "**To the pole P** → reflected at an **equal angle** to the principal axis.",
            "At least **two** reflected rays are needed to find the image.",
            "**Real**: rays really meet, and a screen can catch it. **Virtual**: they only seem to meet."
        ]]
    },
    {
        title: "Concave mirror: six places for a candle",
        see: { kind: 'rays', shape: 'concave mirror', f: 10 },
        read: [
            "Start with a candle very far from a concave mirror, and bring it closer. Watch what the image does.",
            ["Table", ["Candle", "Image", "Size", "Kind"], ["Very far (infinity)", "At F", "A tiny point", "Real, inverted"], ["Beyond C", "Between F and C", "Smaller", "Real, inverted"], ["At C", "At C", "**Same size**", "Real, inverted"], ["Between C and F", "Beyond C", "Larger", "Real, inverted"], ["At F", "At infinity", "No clear image", "None"], ["Between F and P", "Behind the mirror", "Larger", "**Virtual, erect**"]],
            ["Think", "See the pattern? As the candle comes in towards F, what does the image do?", "It moves **out** and gets **larger**. At F it has gone to infinity. Closer than F, it jumps behind the mirror, upright."],
            ["Example", "Learn only three, and you can work out the rest. **At C: same place and same size. At F: infinity. Inside F: virtual and large.**"],
            ["List", "Where they are used:", "**Torches, searchlights and headlights**: a bulb at F gives a powerful **parallel beam**.", "**Shaving mirrors**: your face is inside F, so it looks larger.", "**Dentists** see a large image of your teeth.", "**Solar furnaces**: large mirrors collect sunlight and make heat."],
            ["Lab", "Try it with a candle", "Mark P, F and C on a table in chalk. Put the mirror at P and move a lit candle through all six places. Move a paper screen to catch each image.", "You get an image on the screen every time, except with the candle **at F** and **inside F**.", "For a candle inside F, look into the mirror itself. That image is virtual."],
            ["Check", "A mirror gives an image that is upright and larger. Which mirror, and where is the object?", ["Convex, anywhere", "Plane, close", "Concave, between P and F", "Concave, at C"], 2, "Only a concave mirror can enlarge, and only inside F is the image upright."]
        ],
        tell: ["Say where the image is, and what it is like, for all six positions of an object in front of a concave mirror.", [
            "**Infinity** → at **F**, point-sized, real and inverted.",
            "**Beyond C** → between F and C, **diminished**, real and inverted.",
            "**At C** → at C, **same size**, real and inverted.",
            "**Between C and F** → beyond C, **enlarged**, real and inverted.",
            "**At F** → at **infinity**.",
            "**Between P and F** → **behind** the mirror, **enlarged, virtual and erect**.",
            "Uses: **headlights and torches, shaving mirrors, dentists, solar furnaces**."
        ]]
    },
    {
        title: "Convex mirror: always small, always upright",
        see: { kind: 'rays', shape: 'convex mirror', f: 10 },
        read: [
            ["Lab", "Pencil and a convex mirror", "Hold a pencil upright in front of a convex mirror and slowly move it away.", "The image is always upright and small. As the pencil goes away, the image gets smaller and moves towards F.", "A convex mirror has only one kind of image."],
            ["Table", ["Object", "Image", "Size", "Kind"], ["At infinity", "At F, behind the mirror", "A tiny point", "Virtual, erect"], ["Anywhere else", "Between P and F, behind the mirror", "Smaller", "Virtual, erect"]],
            ["Think", "Why are a car's side mirrors convex and not flat?", "Two reasons. The image is always **upright**. And because the mirror curves outwards, it has a **wider field of view**, so the driver sees much more of the road."],
            ["Example", "One small convex mirror in a wall of **Agra Fort** shows the whole **Taj Mahal**."],
            ["Careful", "The image is smaller, so a car in that mirror is **nearer** than it looks. That is why some mirrors have a warning on them."],
            ["Check", "Which mirror always gives a smaller, virtual, upright image?", ["Plane", "Concave", "Convex", "All of them"], 2, "Plane gives the same size. Concave changes with distance."]
        ],
        tell: ["Describe the image in a convex mirror and say why it is used in vehicles.", [
            "The image is **always virtual, erect and diminished**.",
            "Object at **infinity** → image at **F** behind the mirror, point-sized.",
            "Object anywhere else → image **between P and F**, behind the mirror.",
            "It is used for **rear-view mirrors**: always an **erect** image, and a **wider field of view**.",
            "A small convex mirror can show a **full-length image** of a tall building."
        ]]
    },
    {
        title: "Signs: which numbers are minus",
        see: 4,
        read: [
            "To do sums, everyone must measure the same way. We use the **New Cartesian Sign Convention**. Think of a graph, with the **pole at the origin** and the principal axis as the x-axis.",
            ["List", "The rules:", "The object is always on the **left**, so light goes from left to right.", "All distances are measured **from the pole**.", "To the **right** (with the light) is **+**. To the **left** is **−**.", "**Above** the axis is **+**. **Below** it is **−**."],
            ["Think", "So what is the sign of u, the object distance?", "**Always minus**, because the object is on the left."],
            ["Table", ["", "Concave mirror", "Convex mirror"], ["**u**", "−", "−"], ["**f**", "**−**", "**+**"], ["**v**", "− if real, + if virtual", "**+** always"], ["**h**", "+", "+"], ["**h′**", "− if real (inverted), + if virtual", "+"]],
            ["Careful", "Put the sign in only when you put in the **number**. Never change the sign inside the formula itself."],
            ["Check", "An object is 20 cm in front of a concave mirror with a focal length of 15 cm. Which is right?", ["u = +20, f = +15", "u = −20, f = +15", "u = −20, f = −15", "u = +20, f = −15"], 2, "Object and focus are both on the left."]
        ],
        tell: ["State the sign convention for mirrors.", [
            "The **pole** is the origin and the **principal axis** is the x-axis.",
            "The **object is on the left**, and distances are measured **from the pole**.",
            "**Right is +, left is −**.",
            "**Above the axis is +, below is −**.",
            "**u is always negative**.",
            "**f is negative for concave** and **positive for convex** mirrors."
        ]]
    },
    {
        title: "Mirror formula and magnification",
        see: 4,
        read: [
            ["Equation", "1/v + 1/u = 1/f", "v is the image distance, u the object distance and f the focal length. It works for every spherical mirror, and for every position."],
            ["Equation", "m = h′/h = −v/u", "Magnification: how many times as tall as the object the image is."],
            ["List", "What m tells you:", "**m is negative** → real and inverted", "**m is positive** → virtual and erect", "**More than 1** → enlarged. **Less than 1** → diminished. (Ignore the sign.)"],
            ["Order", "Every sum, in the same order:", "Write down u, v, f and h **with signs**.", "Write the **formula**.", "Put the numbers in, and find v.", "Find m or h′.", "Say it in **words**: where, real or virtual, and what size."],
            ["Order", "Together: a 4 cm object is 25 cm in front of a concave mirror, f = 15 cm.", "u = −25, f = −15, h = +4", "1/v = 1/f − 1/u = −1/15 + 1/25", "= (−5 + 3)/75 = −2/75, so **v = −37.5 cm**", "m = −v/u = −(−37.5)/(−25) = **−1.5**", "h′ = −1.5 × 4 = **−6 cm**", "Put the screen 37.5 cm in front of the mirror. The image is **real, inverted and larger**, 6 cm tall."],
            ["Think", "Your turn, on paper. A car's convex mirror has R = 3 m. A bus is 5 m away. Where is the image?", "f = +1.5, u = −5. 1/v = 1/1.5 + 1/5 = 6.5/7.5, so **v = +1.15 m**. m = −1.15/(−5) = **+0.23**. The image is 1.15 m behind the mirror, virtual, upright and smaller."],
            ["Check", "A concave mirror gives a real image 3 times as large, with the object 10 cm away. Where is the image?", ["30 cm behind the mirror", "30 cm in front of the mirror", "3.3 cm in front", "13 cm behind"], 1, "Real, so m = −3. −v/u = −3, and u = −10, so v = −30 cm: in front."]
        ],
        tell: ["Write the mirror formula and the magnification formula, and explain the steps of a sum.", [
            "**1/v + 1/u = 1/f**, for all spherical mirrors and all positions.",
            "**m = h′/h = −v/u**.",
            "**Negative m**: real and inverted. **Positive m**: virtual and erect.",
            "Put in the numbers **with their signs**.",
            "A **negative v** means the image is in **front** of the mirror, and so it is real."
        ]]
    },
    {
        title: "Light bends: refraction",
        see: 6,
        read: [
            ["Lab", "The coin that comes back", "Put a coin in a shallow bowl. Move back until the coin is just hidden. Ask a friend to pour in water slowly, without moving the coin.", "The coin **comes into view** again.", "Light from the coin **bends** as it leaves the water, and now reaches your eye. The coin looks **raised**."],
            ["List", "You have seen it before:", "A pencil in a glass of water looks **broken** at the surface.", "A tank or pond looks **shallower** than it is.", "Letters under a thick glass slab look raised.", "A lemon in a glass of water looks **larger** from the side."],
            "When light goes **at a slant** from one transparent medium into another, it changes direction. This is **refraction**. It happens because the **speed** of light changes.",
            ["Table", ["Going from → to", "Speed", "Bends"], ["**Rarer → denser** (air to glass)", "Slows down", "**Towards** the normal"], ["**Denser → rarer** (glass to air)", "Speeds up", "**Away from** the normal"]],
            ["Example", "Push a trolley from a smooth floor onto a carpet at a slant. One front wheel slows first, so the trolley turns. Light does the same."],
            ["Think", "What if the light goes in **straight**, along the normal?", "It doesn't bend. It only slows down. Both wheels reach the carpet together."],
            ["Words", ["Interface", "The surface where two media meet, like air and water"], ["Normal", "The line **perpendicular** (at 90°) to that surface, where the ray hits it"]],
            ["Check", "A ray goes from air into water at a slant. It bends", ["Towards the normal, as it slows down", "Away from the normal, as it slows down", "Towards the normal, as it speeds up", "Not at all"], 0, "Water is optically denser than air."]
        ],
        tell: ["What is refraction, why does it happen, and which way does light bend?", [
            "**Refraction**: light changes direction when it goes **obliquely** from one transparent medium to another.",
            "It is caused by a change in the **speed** of light.",
            "**Rarer to denser**: slows, and bends **towards** the normal.",
            "**Denser to rarer**: speeds up, and bends **away** from the normal.",
            "Along the **normal** there is **no bending**.",
            "So a coin in water looks **raised**, and a pencil looks **bent**."
        ]]
    },
    {
        title: "Through a glass slab",
        see: 6,
        read: [
            ["Lab", "Trace a ray with pins", "Put a glass slab on paper and draw its outline. Fix two pins on a slanting line on one side. Look through the other side, and fix two more pins so that all four look in one line. Take the slab away and join the marks.", "The ray bends **towards** the normal as it goes in, and **away** from it as it comes out.", "The ray that comes out is **parallel** to the one that went in, but **shifted** to the side."],
            ["Words", ["Incident ray", "Goes into the slab"], ["Refracted ray", "Inside the slab"], ["Emergent ray", "Comes out"], ["Lateral displacement", "The sideways shift between the two"]],
            ["Think", "Why does it come out parallel?", "The two faces are **parallel**. The bending at the first face and the bending at the second are **equal and opposite**."],
            ["List", "The laws of refraction:", "The incident ray, the refracted ray and the normal all lie in the **same plane**.", "For one colour of light and one pair of media, **sin i ÷ sin r is a constant**. This is **Snell's law**."],
            ["Careful", "Snell's law uses the **sines** of the angles, not the angles themselves."],
            ["Check", "After a rectangular glass slab, the emergent ray is", ["At 90° to the incident ray", "Parallel to it, but shifted", "Exactly in line with it", "Bent towards the slab"], 1, "Equal and opposite bending, with a small shift."]
        ],
        tell: ["Describe light going through a glass slab, and give the laws of refraction.", [
            "At **air to glass** the ray bends **towards** the normal. At **glass to air** it bends **away**.",
            "The **emergent ray is parallel** to the incident ray, because the bending at parallel faces is **equal and opposite**.",
            "It is **shifted sideways** a little.",
            "Law 1: **incident ray, refracted ray and normal** are in the **same plane**.",
            "Law 2 (**Snell's law**): **sin i / sin r = constant** for a given colour and pair of media."
        ]]
    },
    {
        title: "Refractive index: how much light slows",
        see: 7,
        read: [
            "Light is fastest in empty space: **3 × 10⁸ m/s**. In air it is almost the same. In water and glass it is much slower.",
            ["Equation", "n = speed of light in air (c) ÷ speed in the medium (v)", "The refractive index says how many times slower light is in the medium. It has **no unit**."],
            ["Example", "Glass has n = 1.50. So v = 3 × 10⁸ ÷ 1.50 = **2 × 10⁸ m/s**."],
            "Comparing any two media, n₂₁ is the index of medium 2 **with respect to** medium 1:",
            ["Equation", "n₂₁ = v₁ / v₂   and   n₁₂ = v₂ / v₁", "The two are each other's reciprocals. If medium 1 is air or vacuum, n₂ is called the **absolute** refractive index."],
            ["Table", ["Medium", "n"], ["Air", "1.0003"], ["Ice", "1.31"], ["Water", "1.33"], ["Alcohol", "1.36"], ["Kerosene", "1.44"], ["Turpentine", "1.47"], ["Crown glass", "1.52"], ["Ruby", "1.71"], ["Diamond", "**2.42**"]],
            ["Think", "In which does light go fastest: kerosene, turpentine or water?", "**Water**. It has the smallest n, so it slows light the least."],
            ["Careful", "**Optically denser** isn't the same as heavier. Kerosene has a larger n than water, so it is optically denser, yet it **floats** on water."],
            "You don't have to learn the table. But know what a number means: for diamond, n = 2.42 means light is **2.42 times faster in air** than in diamond.",
            ["Check", "Light travels at 2.25 × 10⁸ m/s in a liquid. Its refractive index is about", ["0.75", "1.33", "1.5", "2.25"], 1, "3 ÷ 2.25 = 1.33. It is probably water."]
        ],
        tell: ["What is refractive index? What does optically denser mean?", [
            "Light travels at **3 × 10⁸ m/s** in vacuum, a little slower in air, and much slower in water or glass.",
            "**n = c / v**. It has **no unit**.",
            "**n₂₁ = v₁/v₂**, the index of medium 2 with respect to medium 1.",
            "With respect to air or vacuum, it is the **absolute refractive index**.",
            "**Larger n** means **optically denser**, and light is **slower** there.",
            "Optical density **isn't mass density**: **kerosene** is optically denser than water, but lighter.",
            "**Diamond** has the highest (2.42), and **air** the lowest."
        ]]
    },
    {
        title: "Lenses: fat in the middle, or thin",
        see: 8,
        read: [
            "A **lens** is a piece of transparent material with **at least one spherical surface**. A magnifying glass is one. Your glasses are too.",
            ["Table", ["Convex lens", "Concave lens"], ["**Thicker in the middle**", "**Thicker at the edges**"], ["Bends light together: **converging**", "Spreads light: **diverging**"], ["Magnifying glass", "Glasses for short sight"]],
            ["Words", ["Optical centre (O)", "The centre of the lens. A ray through it goes **straight on**."], ["Centres of curvature (C₁, C₂)", "A lens has two surfaces, so it has two"], ["Principal axis", "The line through both centres"], ["Principal foci (F₁, F₂)", "A lens has two, one on each side"], ["Focal length (f)", "From O to F"], ["Aperture", "The diameter of the lens's outline"]],
            ["Lab", "Burn paper with a lens", "Hold a convex lens in the sun and get a sharp, bright spot on paper. Never look at the Sun through a lens.", "The paper smokes and may catch fire.", "Parallel rays **meet** at the **principal focus**. The lens-to-paper distance is about f."],
            ["Think", "What does a concave lens do with parallel rays?", "It spreads them. They only **seem to come from** F, on the same side as the light came from."],
            ["Check", "A ray through the optical centre of a lens", ["Bends to F", "Goes on without bending", "Comes back", "Becomes parallel"], 1, "That makes it the easiest ray to draw."]
        ],
        tell: ["Compare convex and concave lenses, and explain the words used for lenses.", [
            "A **lens** is transparent, and bound by **at least one spherical surface**.",
            "**Convex**: thicker in the **middle**, **converging**. **Concave**: thicker at the **edges**, **diverging**.",
            "A lens has **two centres of curvature** and **two principal foci**.",
            "A ray through the **optical centre (O)** goes **undeviated**.",
            "Convex: parallel rays **meet** at F. Concave: they **appear to come from** F.",
            "**Focal length** is the distance from O to F."
        ]]
    },
    {
        title: "Images in lenses",
        see: 9,
        read: [
            ["Order", "Three easy rays (use any two):", "**Parallel to the axis** → through F on the other side (concave: seems to come from F on the same side).", "**Through F** → comes out parallel to the axis.", "**Through O** → straight on."],
            "Now bring a candle towards a **convex** lens. It is the same story as the concave mirror, with **2F** in place of C.",
            ["Table", ["Candle", "Image", "Size", "Kind"], ["Infinity", "At F₂", "A tiny point", "Real, inverted"], ["Beyond 2F₁", "Between F₂ and 2F₂", "Smaller", "Real, inverted"], ["At 2F₁", "At 2F₂", "**Same size**", "Real, inverted"], ["Between F₁ and 2F₁", "Beyond 2F₂", "Larger", "Real, inverted"], ["At F₁", "Infinity", "No clear image", "None"], ["Between F₁ and O", "**Same side** as the candle", "Larger", "**Virtual, erect**"]],
            ["Think", "You read tiny print with a magnifying glass. Where are you holding the print?", "**Inside the focal length.** The image is large, upright and virtual."],
            "A **concave** lens is simple. The image is **always virtual, erect and smaller**, between F₁ and O. For a very distant object it is a tiny point at F₁.",
            ["Careful", "For a mirror, a real image is in **front**. For a lens, a real image is on the **other side**, because light goes through."],
            ["Lab", "A candle and a lens", "Draw five chalk lines on a table, each one focal length apart, and put a convex lens on the middle one. The lines are 2F, F, lens, F and 2F. Move a lit candle from far away to close up, and catch its picture on a screen. Then try a concave lens.", "With the convex lens, the picture grows and moves away as the candle comes closer. Inside F there is **none on the screen**: look through the lens, and it is large and upright. With the concave lens you never get it on the screen. It is always **small and upright**.", "Where the object is decides the image of a convex lens. A concave lens always gives the same kind."],
            ["Check", "A convex lens makes an image the same size as the object, 40 cm from the lens. Its focal length is", ["10 cm", "20 cm", "40 cm", "80 cm"], 1, "Same size means the object is at 2F, so 2f = 40 cm."]
        ],
        tell: ["Say where the image is, and what it is like, for all six positions in front of a convex lens. What about a concave lens?", [
            "Rays: **parallel → through F**, **through F → parallel**, **through O → straight**.",
            "**Infinity** → at F₂, point-sized. **Beyond 2F₁** → between F₂ and 2F₂, smaller.",
            "**At 2F₁** → at 2F₂, **same size**. **Between F₁ and 2F₁** → beyond 2F₂, larger.",
            "All of those are **real and inverted**.",
            "**At F₁** → at infinity. **Between F₁ and O** → same side, **enlarged, virtual and erect**.",
            "**Concave lens**: always **virtual, erect and diminished**, between F₁ and O."
        ]]
    },
    {
        title: "Lens formula, with real sums",
        see: 4,
        read: [
            "The signs work as they do for mirrors, but distances are measured from the **optical centre**.",
            ["Table", ["", "Convex lens", "Concave lens"], ["**f**", "**+**", "**−**"], ["**u**", "−", "−"], ["**v**", "+ if real, − if virtual", "− always"]],
            ["Equation", "1/v − 1/u = 1/f", "Mirror: plus. Lens: **minus**."],
            ["Equation", "m = h′/h = v/u", "For a lens there is **no** minus sign."],
            ["Careful", "The two easiest marks to lose: the sign in the formula, and the minus in m. Remember '**mirror: + and −v/u. Lens: − and v/u**'."],
            ["Order", "Together: a 2 cm object is 15 cm from a convex lens, f = 10 cm.", "u = −15, f = +10, h = +2", "1/v = 1/f + 1/u = 1/10 − 1/15 = 1/30", "**v = +30 cm**, on the other side", "m = v/u = 30/(−15) = **−2**", "h′ = −2 × 2 = **−4 cm**", "The image is **real, inverted and twice as large**."],
            ["Think", "Your turn. A concave lens has f = 15 cm, and the image is 10 cm from it. Where is the object?", "f = −15, v = −10. 1/u = 1/v − 1/f = −1/10 + 1/15 = −1/30, so **u = −30 cm**. m = −10/−30 = **+1/3**: virtual, erect and one third the size."],
            ["Check", "For a lens, m = +0.5. The image is", ["Real and smaller", "Virtual and smaller", "Real and larger", "Virtual and larger"], 1, "Plus means virtual and erect. 0.5 is less than 1, so it is smaller."]
        ],
        tell: ["Write the lens formula and magnification, and say how they differ from the mirror ones.", [
            "Distances are measured from the **optical centre**.",
            "**Convex: f is +**. **Concave: f is −**.",
            "**1/v − 1/u = 1/f** (the mirror formula has a plus).",
            "**m = h′/h = v/u** (the mirror one has a minus).",
            "**v positive** → real, on the other side. **v negative** → virtual, on the same side.",
            "**m negative** → inverted and real. **m positive** → erect and virtual."
        ]]
    },
    {
        title: "Power of a lens",
        see: { kind: 'scale', label: 'Power', unit: ' D', from: 0.5, to: 10, step: 0.5, stops: [[0.5, 'f = 2 m', 'P = 1 ÷ 2 = 0.5 D. Bends light very little.', '#8FB8DE'], [1, 'f = 1 m', 'P = 1 ÷ 1 = 1 D.', '#6FA3D2'], [2, 'f = 50 cm', 'P = 1 ÷ 0.5 = 2 D.', '#4F8EC6'], [4, 'f = 25 cm', 'P = 1 ÷ 0.25 = 4 D.', '#3577B0'], [10, 'f = 10 cm', 'P = 1 ÷ 0.1 = 10 D. Bends light sharply.', '#1F5E96']] },
        read: [
            "A lens with a **short** focal length bends light sharply. One with a long focal length bends it only a little.",
            ["Think", "So which is the stronger lens, f = 10 cm or f = 1 m?", "**10 cm**. Smaller focal length, more power."],
            ["Equation", "P = 1 / f   (f in metres)", "The unit is the **dioptre (D)**. **1 D** is the power of a lens with a focal length of **1 metre**."],
            ["Table", ["Lens", "Power"], ["Convex", "**+**"], ["Concave", "**−**"]],
            ["Example", "+2.0 D is convex, with f = 1/2 = **0.5 m**. −2.5 D is concave, with f = **−0.4 m**. A concave lens with f = 2 m has P = **−0.5 D**."],
            "Put lenses together, touching, and their powers simply **add up**.",
            ["Equation", "P = P₁ + P₂ + P₃ + …", "For example, +2.0 D and +0.25 D together act as one lens of +2.25 D."],
            "That is how an optician tests your eyes: by changing lenses in a frame until you see well, and adding their powers. **Cameras, microscopes and telescopes** use several lenses together, to make the image sharper and larger.",
            ["Careful", "Change **cm to metres** first. With f = 25 cm, P = 1/0.25 = **4 D**, not 0.04."],
            ["Check", "A needle and its image are the same size, and the image is 50 cm from a convex lens. Its power is", ["+2 D", "+4 D", "−4 D", "+0.5 D"], 1, "Same size means 2f = 50 cm, so f = 25 cm = 0.25 m and P = +4 D. The needle is also 50 cm away."]
        ],
        tell: ["What is the power of a lens? How do you find it, and how do you combine lenses?", [
            "**Power** is the degree to which a lens **converges or diverges** light. **P = 1/f**.",
            "**f must be in metres**. The unit is the **dioptre (D)**.",
            "**1 D** is the power of a lens with a focal length of **1 m**.",
            "**Convex +, concave −**.",
            "Lenses in contact: **P = P₁ + P₂ + P₃ + …**",
            "Opticians, **cameras, microscopes and telescopes** use combinations of lenses."
        ]]
    }
]);
