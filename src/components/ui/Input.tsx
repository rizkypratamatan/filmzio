import React from "react";


type Props = {
	className?: string;
	type?: "text" | "password" | "email" | "password_confirmation";
	placeholder?: string;
	value?: string;
};

const Input: React.FC<Props> = ({className, type, placeholder, value, ...props}) => {
	return <input className={className} type={type} placeholder={placeholder} value={value} {...props}/>;
};

export default Input;
