

"use client";


import {
Globe,
BadgeDollarSign,
Settings,
Headphones
} from "lucide-react";


import { motion } from "framer-motion";


const icons = {

Globe,

BadgeDollarSign,

Settings,

Headphones,

};



interface Props {

title:string;

description:string;

icon:string;

}



export default function AdvantageCard({

title,

description,

icon

}:Props){


const Icon =
icons[icon as keyof typeof icons];



return (

<motion.div

whileHover={{
y:-6
}}

className="
rounded-2xl
border
border-white/10
bg-white/5
p-6
backdrop-blur-xl
"

>


<div

className="
flex
h-12
w-12
items-center
justify-center
rounded-xl
bg-emerald-500/10
"

>

<Icon

className="
h-6
w-6
text-emerald-400
"

/>

</div>



<h3

className="
mt-5
text-xl
font-semibold
text-white
"

>

{title}

</h3>



<p

className="
mt-3
text-slate-400
leading-7
"

>

{description}

</p>


</motion.div>


)

}