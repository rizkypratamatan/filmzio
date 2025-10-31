import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import {IconAdjustmentsHorizontal, IconSearch} from "@tabler/icons-react";
import React from "react";


const Search: React.FC = () => {
	return <div className="basis-234.5 flex h-8.75 bg-background-200 border border-border-300 rounded-3xl">
		<div className="grow flex items-center pl-3.75">
			<IconAdjustmentsHorizontal className="size-6 text-icon-100 cursor-pointer"/>
			<Input className="h-full px-4"/>
		</div>
		<Button className="basis-17 flex justify-center items-center border border-border-200 rounded-3xl">
			<IconSearch className="size-5 text-icon-100"/>
		</Button>
	</div>;
};

export default Search;
