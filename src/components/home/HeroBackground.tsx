"use client";


import { motion } from "framer-motion";


export default function HeroBackground(){


const circles = Array.from(
{length:12},
(_,i)=>i
);


return (

<div
className="
absolute
inset-0
overflow-hidden
pointer-events-none
"
>


{/* Blue Glow */}

<div
className="
absolute
top-20
left-1/2
h-[500px]
w-[500px]
-translate-x-1/2
rounded-full
bg-blue-600/20
blur-[120px]
"
/>


{/* Green Glow */}

<div
className="
absolute
bottom-0
right-20
h-[300px]
w-[300px]
rounded-full
bg-emerald-500/10
blur-[100px]
"
/>



{
circles.map((item)=>(

<motion.div

key={item}

animate={{

y:[0,-40,0],

opacity:[0.2,0.7,0.2]

}}

transition={{

duration:
5 + item,

repeat:
Infinity,

delay:
item*0.2

}}

className="
absolute
h-2
w-2
rounded-full
bg-blue-400
"

style={{

left:`${Math.random()*100}%`,

top:`${Math.random()*100}%`

}}

/>

))
}


</div>

)

}

