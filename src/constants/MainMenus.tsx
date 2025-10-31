import {IconChevronDown, IconHome, IconPalette, IconVideo} from "@tabler/icons-react";
import React from "react";


interface Interface {
	href: string;

	icon: React.ReactNode;

	text: string;

	chevron: React.ReactNode;
}


const MainMenus: Interface[] = [
	{
		href: '/',
		icon: <IconHome className="size-6"/>,
		text: 'Home',
		chevron: <IconChevronDown className="size-4"/>
	},
	{
		href: '/videos',
		icon: <IconVideo className="size-6"/>,
		text: 'Videos',
		chevron: <IconChevronDown className="size-4"/>
	},
	{
		href: '/actress',
		icon: <IconPalette className="size-6"/>,
		text: 'Actress',
		chevron: <IconChevronDown className="size-4"/>
	}
];

export default MainMenus;
