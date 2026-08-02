

"use client";


import Link from "next/link";

import {
ArrowRight,
School,
Hospital,
ShoppingCart
} from "lucide-react";


import { motion } from "framer-motion";


const icons = {

School,

Hospital,

ShoppingCart,

};



interface ProductCardProps {

title:string;

description:string;

icon:string;

features:string[];

href:string;

}



export default function ProductCard({

title,

description,

icon,

features,

href

}:ProductCardProps){


const Icon =
icons[icon as keyof typeof icons];



return (

<motion.div

whileHover={{
y:-8
}}

transition={{
duration:0.3
}}

className="
rounded-2xl
border
border-white/10
bg-white/5
p-8
backdrop-blur-xl
"

>


<div
className="
mb-6
flex
h-14
w-14
items-center
justify-center
rounded-xl
bg-blue-600/20
"
>

<Icon
className="
h-7
w-7
text-blue-400
"
/>

</div>



<h3
className="
text-2xl
font-bold
text-white
"
>

{title}

</h3>



<p
className="
mt-4
text-slate-300
"
>

{description}

</p>



<ul
className="
mt-6
space-y-2
text-sm
text-slate-400
"
>

{
features.slice(0,4).map((feature)=>(

<li
key={feature}
>
✓ {feature}
</li>

))
}

</ul>



<Link

href={`/en${href}`}

className="
mt-8
inline-flex
items-center
text-blue-400
hover:text-blue-300
"

>

Learn More

<ArrowRight
className="
ml-2
h-4
w-4
"
/>


</Link>



</motion.div>

)

}