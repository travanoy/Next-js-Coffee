import { Button } from "@/components/ui/button";


export default function Cta() {
  return (
    <section className="pb-24 text-center">
      <p className="font-playfair text-lg text-muted">Great ideas start with great coffee, Lets help you achieve that</p>
      <p className="mt-2 font-playfair text-3xl font-bold text-brown">Get started today.</p>
      <Button nativeButton={false} render={<a href="#subscribe" />} className="mt-8">Join Us</Button>
    </section>
  );
}
