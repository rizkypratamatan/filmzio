import HeroItem from "@/components/home/HeroItem";
import Image from "next/image";
import React from "react";


const Hero: React.FC = () => {
	return <div className="hero">
		<HeroItem className="row-span-2" href="/" duration="00:15" categoryHref="/" categoryName="Gaming" title="New MMORPG coming this summer" year="2025" view="2.4K">
			<Image className="h-full object-cover duration-300" src="/images/video-image.jpg" width={1100} height={684} alt="Video Thumbnail"/>
		</HeroItem>
		<HeroItem className="col-span-2" href="/" duration="00:15" categoryHref="/" categoryName="Gaming" title="New MMORPG coming this summer" year="2025" view="2.4K">
			<Image className="h-full object-cover duration-300" src="/images/video-image.jpg" width={1100} height={684} alt="Video Thumbnail"/>
		</HeroItem>
		<HeroItem href="/" duration="00:15" categoryHref="/" categoryName="Gaming" title="New MMORPG coming this summer" year="2025" view="2.4K">
			<Image className="h-full object-cover duration-300" src="/images/video-image.jpg" width={1100} height={684} alt="Video Thumbnail"/>
		</HeroItem>
		<HeroItem href="/" duration="00:15" categoryHref="/" categoryName="Gaming" title="New MMORPG coming this summer" year="2025" view="2.4K">
			<Image className="h-full object-cover duration-300" src="/images/video-image.jpg" width={1100} height={684} alt="Video Thumbnail"/>
		</HeroItem>
	</div>
};

export default Hero;
