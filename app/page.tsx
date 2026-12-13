import HeroSection41 from "@/components/ui/shadcn-studio-hero-section-41";
import type {
  MenuData,
  NavigationSection,
  StatItem,
} from "@/components/ui/shadcn-studio-hero-section-41";

export const metadata = { title: "Sabor — Cocina de autor" };

const navigationData: NavigationSection[] = [
  { title: "Nosotros", href: "#" },
  { title: "Testimonios", href: "#" },
  { title: "Contacto", href: "#" },
  { title: "Ofertas", href: "#" },
];

const stats: StatItem[] = [
  { value: "12+", label: "Años de cocina" },
  { value: "40", label: "Platos en carta" },
  { value: "4.9★", label: "Valoración" },
];

const menudata: MenuData[] = [
  {
    id: 1,
    img: "https://cdn.21st.dev/assets/mirror/87/87f3508fd9ddd1feec9e242a33cebd948fa846554482db5c230c8e01412815d1.png",
    imgAlt: "Ensalada de penne caprese",
    name: "Penne caprese",
    description: "Pasta fresca con mozzarella, tomate cherry y hojas verdes.",
    price: "Bs 58",
    userComment:
      "El ambiente es perfecto y la comida está deliciosa. ¡Muy recomendado!",
    userName: "Carlos M.",
    userRole: "Cliente frecuente",
    userAvatar:
      "https://cdn.21st.dev/assets/mirror/70/7085c77a7a6d158a70c96de353e7ff0f4965826fda66a1a15bfb117adbab23a5.png",
  },
  {
    id: 2,
    img: "https://cdn.21st.dev/assets/mirror/1a/1a7fd7d61f2ff0fef5d573855fefc5909e9ebe6b573dbccc801facec0ef49377.png",
    imgAlt: "Bowl mediterráneo",
    name: "Bowl mediterráneo",
    description: "Verduras frescas, aceitunas y aderezo de limón de la casa.",
    price: "Bs 52",
    userComment:
      "La mejor experiencia para comer en la ciudad. El personal es amable y el menú, excepcional.",
    userName: "Lucía R.",
    userRole: "Food blogger",
    userAvatar:
      "https://cdn.21st.dev/assets/mirror/52/52a6fca15c519f45a65d5b547ce8104ffa0bc6149b496a6829da78e9a514e5ab.png",
  },
  {
    id: 3,
    img: "https://cdn.21st.dev/assets/mirror/4b/4b782394554d00d1d840fa90b2d2a37fbfee34c07800652a5ac718dc32205bc3.png",
    imgAlt: "Ensalada de la casa",
    name: "Ensalada de la casa",
    description: "Mezcla de temporada con queso fresco y vinagreta suave.",
    price: "Bs 45",
    userComment:
      "Cada plato está hecho con cariño. ¡Este lugar nunca decepciona!",
    userName: "Andrea P.",
    userRole: "Cliente",
    userAvatar:
      "https://cdn.21st.dev/assets/mirror/49/4973a15208f8b3280f0dac82f61e010823b3ccd54e729b5370ca97422ceb083c.png",
  },
  {
    id: 4,
    img: "https://cdn.21st.dev/assets/mirror/06/0649f8730b8b1afaa6854343ac026050ddd78538b612569d44151c0f804df506.png",
    imgAlt: "Pasta fresca del día",
    name: "Pasta fresca del día",
    description: "Receta que cambia cada semana según el mercado.",
    price: "Bs 62",
    userComment:
      "Gran ambiente y sabores increíbles. ¡Un restaurante que hay que visitar!",
    userName: "Diego S.",
    userRole: "Cliente frecuente",
    userAvatar:
      "https://cdn.21st.dev/assets/mirror/94/9451db1a91eab519563106259e9ec936bb7169c24f38485461894f6be2ef1368.png",
  },
  {
    id: 5,
    img: "https://cdn.21st.dev/assets/mirror/4b/4b782394554d00d1d840fa90b2d2a37fbfee34c07800652a5ac718dc32205bc3.png",
    imgAlt: "Ensalada de temporada",
    name: "Ensalada de temporada",
    description: "Ingredientes del día, ligera y con mucho sabor.",
    price: "Bs 48",
    userComment:
      "Cada plato está hecho con cariño. ¡Este lugar nunca decepciona!",
    userName: "Valeria T.",
    userRole: "Cliente",
    userAvatar:
      "https://cdn.21st.dev/assets/mirror/49/4973a15208f8b3280f0dac82f61e010823b3ccd54e729b5370ca97422ceb083c.png",
  },
];

const HeroSection41Page = () => {
  return (
    <HeroSection41 navigationData={navigationData} menudata={menudata} stats={stats} />
  );
};

export default HeroSection41Page;
