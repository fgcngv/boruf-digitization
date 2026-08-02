"use client";


import Link from "next/link";

import { Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useParams } from "next/navigation";
import {
Sheet,
SheetContent,
SheetTrigger,
} from "@/components/ui/sheet";


import {
navigation
} from "@/lib/navigation";



export default function Navbar(){
    const params = useParams();

    const locale = params.locale || "en";

return (

<header
className="
fixed
top-0
z-50
w-full
border-b
border-white/10
bg-[#020617]/80
backdrop-blur-xl
">


<div
className="
mx-auto
flex
h-20
max-w-7xl
items-center
justify-between
px-6
">


{/* Logo */}

<Link
href="/"
className="
text-xl
font-bold
tracking-wide
text-white
">
<img width={160} src="/images/logo9.png" alt="BORUFDIGITIZATION" />
BORUF

<span
className="
text-blue-500
">
DIGITIZATION
</span>

</Link>



{/* Desktop Menu */}

<nav
className="
hidden
lg:flex
items-center
gap-8
">


{
navigation.map((item)=>(

<Link

key={item.title}

href={`/${locale}${item.href}`}

className="
text-sm
text-slate-300
transition
hover:text-white
"

>

{item.title}

</Link>

))
}


</nav>

{/* Mobile */}

<div
className="
lg:hidden
">

<Sheet>
<SheetTrigger

className="
inline-flex
h-10
w-10
items-center
justify-center
rounded-md
text-white
hover:bg-white/10
transition
"

>

<Menu className="h-5 w-5" />

</SheetTrigger>

<SheetContent
side="right"
className="
bg-[#020617]
border-white/10
">


<nav
className="
flex
flex-col
gap-6
mt-10
">

{
navigation.map((item)=>(

<Link

key={item.title}

href={`/${locale}${item.href}`}

className="
text-white
"

>

{item.title}

</Link>

))
}

<Link href={`/${locale}/contact?type=demo`}>

<Button
className="
bg-blue-600
hover:bg-blue-700
"
>
Request Demo
</Button>

</Link>

</nav>


</SheetContent>


</Sheet>


</div>


</div>


</header>


);

}

