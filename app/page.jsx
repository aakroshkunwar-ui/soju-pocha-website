export default function SojuPochaWebsite() {
  const locationPhotos = [
    {
      title: "Soju Pocha Rua da Rosa",
      image:
        "https://sojupocha.pt/wp-content/uploads/2025/08/rua-rosa-lisabon-e1755763057357.webp",
    },
    {
      title: "Soju Pocha Saldanha",
      image:
        "https://sojupocha.pt/wp-content/uploads/2025/08/saldanha-e1755763099302.webp",
    },
    {
      title: "Dining Room",
      image:
        "https://cdn.thefork.com/tf-lab/image/upload/w_500,h_500,c_fill,q_auto,f_auto,g_auto:subject/restaurant/e1860cc3-7ba3-4981-b7f0-6b33001a4399/21bf3dc8-0422-408c-802a-b65d84222cc3.jpg",
    },
    {
      title: "Pocha Night Vibe",
      image:
        "https://cdn.thefork.com/tf-lab/image/upload/w_640,c_fill,q_auto,f_auto/customer/218b970c-98db-49af-8211-29bf6e4ed301/74881fac-e936-4734-8268-2392b65059bf.jpg",
    },
  ];

  const featuredMenuPhotos = [
    {
      title: "Korean Fried Chicken",
      image:
        "https://cdn.thefork.com/tf-lab/image/upload/w_500,h_500,c_fill,q_auto,f_auto,g_auto:subject/restaurant/e1860cc3-7ba3-4981-b7f0-6b33001a4399/f3b4baca-e18d-40c3-baf3-66a5a4bb21a9.jpg",
    },
    {
      title: "Kimchi Pancake",
      image:
        "https://cdn.thefork.com/tf-lab/image/upload/w_500,h_500,c_fill,q_auto,f_auto,g_auto:subject/restaurant/e1860cc3-7ba3-4981-b7f0-6b33001a4399/e90f5b16-f27e-42a3-9841-bde30c3fbc9b.jpg",
    },
    {
      title: "Dak Galbi with Cheese",
      image:
        "https://cdn.thefork.com/tf-lab/image/upload/w_500,h_500,c_fill,q_auto,f_auto,g_auto:subject/restaurant/e1860cc3-7ba3-4981-b7f0-6b33001a4399/4af9fdbe-95a3-41e0-bc08-4a03cc692ee7.jpg",
    },
    {
      title: "Tteok-bok ki",
      image:
        "https://cdn.thefork.com/tf-lab/image/upload/w_500,h_500,c_fill,q_auto,f_auto,g_auto:subject/restaurant/e1860cc3-7ba3-4981-b7f0-6b33001a4399/9c82c6e2-8d3a-4dcf-ad00-3800c507a6ba.jpg",
    },
    {
      title: "Bulgogi Plate",
      image:
        "https://cdn.thefork.com/tf-lab/image/upload/w_640,c_fill,q_auto,f_auto/customer/218b970c-98db-49af-8211-29bf6e4ed301/9a59500b-61b2-437d-92e0-227c9534fe0e.jpg",
    },
    {
      title: "Jap Chae",
      image:
        "https://cdn.thefork.com/tf-lab/image/upload/w_640,c_fill,q_auto,f_auto/customer/218b970c-98db-49af-8211-29bf6e4ed301/07cc4a67-f0ea-48d0-8926-ecc15c812209.jpg",
    },
    {
      title: "BBQ Table",
      image:
        "https://cdn.thefork.com/tf-lab/image/upload/w_640,c_fill,q_auto,f_auto/customer/218b970c-98db-49af-8211-29bf6e4ed301/8efb86a4-2b3f-4419-b247-8342ce91d55a.jpg",
    },
    {
      title: "Top Table Spread",
      image:
        "https://cdn.thefork.com/tf-lab/image/upload/w_640,c_fill,q_auto,f_auto/customer/218b970c-98db-49af-8211-29bf6e4ed301/719e59c8-96c0-4f9a-962b-a23e4ab07200.jpg",
    },
  ];

  const menuSections = [
    {
      title: "Appetizers",
      items: [
        ["Goon man du (5 piece) - vegetable / chicken / pork", "€6.50"],
        ["Goon man du (5 piece) - prawn", "€7.50"],
        ["Corn cheese", "€7.50"],
        ["Jap chae - vegetables bulgogi", "€11.99"],
        ["Jap chae - beef bulgogi", "€12.50"],
        ["Korean corn dog - classic", "€6.50"],
        ["Korean corn dog - half & half", "€7.99"],
        ["Korean corn dog - cheese", "€7.50"],
        ["Eby fry", "€7.50"],
        ["Tteok-bok ki", "€12.50"],
        ["Pan cake - kimchi", "€11.50"],
        ["Pan cake - sea food", "€12.50"],
        ["Pan cake - vegan / mushroom", "€12.50"],
        ["Veg tempura", "€5.99"],
        ["Springroll", "€3.99"],
      ],
    },
    {
      title: "Side Dishes",
      items: [
        ["Rice", "€2.99"],
        ["Slice tofu", "€2.99"],
        ["Spring onion kimchi", "€2.99"],
        ["Kimchi", "€2.99"],
        ["Fresh garlic and chilli", "€2.99"],
        ["Yellow radish", "€2.99"],
        ["Lettuce", "€2.50"],
        ["Cucumber", "€2.99"],
        ["3 acompanhamentos à escolha", "€6.99"],
      ],
    },
    {
      title: "Main Menu",
      items: [
        ["Jaeyook bokum (spicy pork)", "€13.99"],
        ["Dak gal bi (spicy chicken with cheese)", "€14.50"],
        ["Mushroom bokum", "€13.50"],
        ["Dubu (tofu) kimchi with pork", "€15.99"],
        ["Kimchi jiigae with pork", "€15.99"],
        ["Beef bulgogi", "€14.50"],
        ["Doen jang jijigae - beef", "€14.99"],
        ["Doen jang jijigae - veg", "€13.99"],
        ["Dak gae jang", "€13.99"],
        ["Soon dubu jjigae", "€15.99"],
        ["Bibim bap menu - with beef bulgogi", "€14.50"],
        ["Bibim bap menu - with chicken bibimbap", "€13.99"],
      ],
    },
    {
      title: "Chef Specials",
      items: [
        ["Korean style chicken", "€14.99"],
        ["Korean style chicken - with sweet & chilly sauce", "€16.00"],
        ["Korean style chicken - with soy galic sauce", "€16.00"],
        ["Original crispy fried chicken", "€14.99"],
        ["Original crispy fried chicken - with sweet & chilly sauce", "€15.99"],
        ["Original crispy fried chicken - with soy galic sauce", "€15.99"],
        ["Fried tofu with sweet & chilly", "€13.50"],
      ],
    },
    {
      title: "Korean BBQ",
      items: [
        ["Beef bulgogi (180 g)", "€15.99"],
        ["Pork belly (180 g)", "€14.99"],
        ["Beef la galbi (180 g)", "€16.99"],
        ["Secreto (180 g)", "€15.99"],
        ["Soja pocha special BBQ set", "€49.00"],
      ],
    },
    {
      title: "Desserts & Drinks",
      items: [
        ["Mochi", "€4.99"],
        ["Doriyaki", "€4.99"],
        ["Icecream - vanilla", "€4.99"],
        ["Icecream - chocolate", "€4.99"],
        ["Icecream - strawberry", "€4.99"],
        ["Icecream - mixed", "€4.99"],
        ["Soju cham yi sul fresh 16.5% 360ml", "€10.00"],
        ["Soju de sabor / flavoured jinro / chum churum", "€10.00"],
        ["Soju shot", "€2.50"],
        ["Soju original 20.1% 360 ml", "€12.50"],
        ["Makgeolli 6% 750ml", "€12.00"],
        ["Sweet korean passion", "€9.50"],
        ["Green island", "€10.00"],
        ["Seul mule", "€10.00"],
        ["Melona soju", "€11.00"],
        ["Milkis ju", "€9.00"],
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,80,80,0.28),transparent_30%),radial-gradient(circle_at_right,rgba(255,180,80,0.18),transparent_30%),linear-gradient(to_bottom,rgba(0,0,0,0.2),rgba(0,0,0,0.85))]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-2 md:px-10 md:py-24">
          <div className="flex flex-col justify-center">
            <div className="mb-4 inline-flex w-fit rounded-full border border-red-400/30 bg-red-500/10 px-4 py-1 text-sm text-red-200">
              Korean BBQ • Late Night Food • Soju Vibes
            </div>
            <h1 className="text-5xl font-black leading-tight md:text-7xl">
              SOJU <span className="text-red-400">POCHA</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-neutral-300 md:text-xl">
              A bold Korean dining experience in Lisbon with signature fried chicken,
              sizzling BBQ, comforting stews, cocktails, and late-night pocha energy.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#menu"
                className="rounded-2xl bg-red-500 px-6 py-3 font-semibold text-white shadow-lg shadow-red-500/20 transition hover:scale-[1.02]"
              >
                View Menu
              </a>
              <a
                href="#gallery"
                className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                Explore Photos
              </a>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4 text-sm text-neutral-300 sm:grid-cols-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-2xl font-bold text-white">€3.99+</div>
                <div>Small bites</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-2xl font-bold text-white">€49</div>
                <div>BBQ set</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-2xl font-bold text-white">2</div>
                <div>Lisbon spots shown</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-2xl font-bold text-white">K-food</div>
                <div>Street-style feel</div>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {locationPhotos.map((photo, index) => (
              <div
                key={photo.title}
                className={`overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl ${
                  index === 0 ? "sm:col-span-2" : ""
                }`}
              >
                <img
                  src={photo.image}
                  alt={photo.title}
                  className={`w-full object-cover ${index === 0 ? "h-72" : "h-52"}`}
                />
                <div className="p-4 text-sm text-neutral-300">{photo.title}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10" id="gallery">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-red-300">Gallery</p>
            <h2 className="mt-2 text-3xl font-bold md:text-4xl">Restaurant & Menu Photos</h2>
          </div>
          <p className="max-w-xl text-sm text-neutral-400">
            A mix of official website visuals and public menu or dining photos to show the atmosphere, dishes, and BBQ experience.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {featuredMenuPhotos.map((photo) => (
            <div
              key={photo.title}
              className="overflow-hidden rounded-3xl border border-white/10 bg-neutral-900"
            >
              <img src={photo.image} alt={photo.title} className="h-60 w-full object-cover" />
              <div className="p-4 text-sm text-neutral-300">{photo.title}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-neutral-900/70" id="menu">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10">
          <div className="mb-10 max-w-2xl">
            <p className="text-sm uppercase tracking-[0.3em] text-red-300">Menu</p>
            <h2 className="mt-2 text-3xl font-bold md:text-4xl">Public menu prices added to the site</h2>
            <p className="mt-4 text-neutral-400">
              Built with publicly visible items and prices so guests can quickly browse what to order.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {menuSections.map((section) => (
              <div
                key={section.title}
                className="rounded-3xl border border-white/10 bg-neutral-950/80 p-6 shadow-xl"
              >
                <h3 className="mb-5 text-2xl font-bold text-red-300">{section.title}</h3>
                <div className="space-y-3">
                  {section.items.map(([name, price]) => (
                    <div
                      key={`${section.title}-${name}`}
                      className="flex items-start justify-between gap-4 border-b border-white/5 pb-3 text-sm md:text-base"
                    >
                      <span className="max-w-[75%] text-neutral-200">{name}</span>
                      <span className="shrink-0 rounded-full bg-white/5 px-3 py-1 font-semibold text-white">
                        {price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <div className="grid gap-8 rounded-[2rem] border border-white/10 bg-gradient-to-br from-red-500/10 to-orange-400/10 p-8 md:grid-cols-2 md:p-10">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-red-300">Visit</p>
            <h2 className="mt-2 text-3xl font-bold">Bring the pocha energy online</h2>
            <p className="mt-4 text-neutral-300">
              This website layout is designed to help customers discover the food, feel the vibe, and check prices fast before booking or visiting.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
              <div className="text-lg font-semibold">Rua da Rosa</div>
              <div className="mt-2 text-sm text-neutral-300">R. da Rosa 99, 1200-043 Lisboa</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
              <div className="text-lg font-semibold">Saldanha / Avenidas Novas</div>
              <div className="mt-2 text-sm text-neutral-300">Av. Marquês de Tomar 95, 1050-154 Lisboa</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
