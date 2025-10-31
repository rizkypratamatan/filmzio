import MainMenus from "@/constants/MainMenus";
import {IconArrowNarrowLeft} from "@tabler/icons-react";
import Link from "next/link";
import React from "react";


const Sidebar: React.FC = () => {
	return <div className="fixed w-50 h-screen border-r border-border-100">
		<div className="flex justify-center items-center h-11.25 mt-17.5">
			<IconArrowNarrowLeft className="text-icon-100"/>
		</div>
		<nav>
			<ul>
				{MainMenus.map((mainmenu, index) => <li key={index}>
					<div className="flex justify-between items-center h-13.5 px-4 text-text-300">
						<Link className="flex gap-4 items-center" href={mainmenu.href}>
							{mainmenu.icon}
							<span>{mainmenu.text}</span>
						</Link>
						{mainmenu.chevron}
					</div>
				</li>)}
			</ul>
		</nav>
	</div>;
};

export default Sidebar;
