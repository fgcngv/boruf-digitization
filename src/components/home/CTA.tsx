

import Link from "next/link";

import Container from "@/components/ui/Container";

import Section from "@/components/ui/Section";

import {
ArrowRight
} from "lucide-react";


export default function CTA(){


return (

<Section>


<Container>


<div

className="
relative
overflow-hidden
rounded-3xl
border
border-white/10
bg-gradient-to-br
from-blue-600/20
to-emerald-500/10
px-8
py-16
text-center
"

>


<div

className="
absolute
inset-0
bg-white/5
blur-3xl
"

></div>




<div

className="
relative
z-10
mx-auto
max-w-3xl
"

>


<h2

className="
text-4xl
font-bold
text-white
md:text-5xl
"

>

Ready to Transform Your
Organization Digitally?

</h2>



<p

className="
mt-6
text-lg
leading-8
text-slate-300
"

>

Partner with BORUF DIGITIZATION
to implement reliable software solutions
that improve efficiency and growth.

</p>




<div

className="
mt-10
flex
flex-wrap
justify-center
gap-4
"

>


<Link

href="/en/contact?type=demo"

className="
inline-flex
items-center
rounded-xl
bg-blue-600
px-6
py-3
font-medium
text-white
transition
hover:bg-blue-700
"

>

Request Demo

<ArrowRight
className="
ml-2
h-5
w-5
"
/>

</Link>




<Link

href="/en/contact?type=demo"
className="
rounded-xl
border
border-white/20
px-6
py-3
font-medium
text-white
transition
hover:bg-white/10
"

>

Contact Us

</Link>



</div>



</div>


</div>


</Container>


</Section>

)

}