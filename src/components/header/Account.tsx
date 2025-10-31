import Button from "@/components/ui/Button";
import {IconMoon, IconUserCircle} from "@tabler/icons-react";
import React from "react";


const Account: React.FC = () => {
	return <div className="flex items-center gap-4">
		<Button className="flex justify-center items-center gap-1.5 w-28 h-9 bg-background-300 rounded-3xl text-text-200">
			<IconUserCircle className="size-6"/>
			<span className="text-sm">Sign In</span>
		</Button>
		<IconMoon className="size-7 text-icon-100 cursor-pointer"/>
	</div>;
};

export default Account;
