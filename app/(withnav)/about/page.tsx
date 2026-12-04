import AboutPage from "@/components/pages/about/about";


export const metadata = {
  title: 'Coffee Shop | About',
  description: 'About Page',
};

export default function About() {
  return (
    <div>
      <h1>About Page</h1>
      <AboutPage />
    </div>
  );
}