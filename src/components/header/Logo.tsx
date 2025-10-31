import Image from "next/image";
import React from "react";


const Logo: React.FC = () => {
	return <h1>
		<Image src="/images/logo.png" width={175} height={30} alt={`${process.env.NEXT_PUBLIC_APP_NAME} Logo`}/>
	</h1>;
};

export default Logo;
