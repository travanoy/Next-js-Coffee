'use client';
import { useMobile } from "@/hooks/use-mobile";
import Image from "next/image";



export default function ContactPage() {
    const isMobile = useMobile();

    if (isMobile) {
        return (
            <div className="w-full h-screen">
                <h1>Contact</h1>
            </div>
        );
    }
    
    return (
        <div className="w-full h-screen">
            <Image src="https://stg-uploads.slidenest.com/template_2518/templateColor_2417/previewImages/coffee-shop-simple-powerpoint-google-slides-keynote-presentation-template-25.jpeg" alt="Contact" fill />
            
        </div>
    );
}