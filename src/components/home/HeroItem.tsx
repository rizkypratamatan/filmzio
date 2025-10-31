import {IconCalendarEvent, IconEye, IconPlayerPlayFilled} from "@tabler/icons-react";
import Link from "next/link";
import React from "react";


type Props = {
	children: React.ReactNode;
	className?: string;
	href: string;
	duration: string;
	categoryHref: string;
	categoryName: string;
	title: string;
	year: string;
	view: string;
};

const HeroItem: React.FC<Props> = ({children, className, href, duration, categoryHref, categoryName, title, year, view}) => {
	return <div className={`${className} relative overflow-hidden [&:hover>img]:scale-110 [&:hover>a]:opacity-100`}>
		{children}
		<Link className="absolute top-0 size-full bg-background-rgba-100 opacity-0 duration-300" href={href}>
			<IconPlayerPlayFilled className="hero-play-icon"/>
		</Link>
		<p className="absolute right-4 top-4 px-2 py-0.5 bg-background-rgba-100 rounded-lg text-sm text-text-200">{duration}</p>
		<div className="absolute left-6 bottom-6 flex flex-col gap-2 items-start">
			<Link className="px-2 py-0.5 bg-background-rgba-100 border border-border-400 text-sm text-text-200" href={categoryHref}>{categoryName}</Link>
			<Link className="text-lg text-text-200 line-clamp-1" href={href}>{title}</Link>
			<p className="flex gap-4 items-center text-sm text-text-400">
				<span className="flex gap-1 items-center"><IconCalendarEvent/>{year}</span>
				<span className="flex gap-1 items-center"><IconEye/>{view} views</span>
			</p>
		</div>
	</div>;
};

export default HeroItem;
