

import Container from "@/components/ui/Container";

import Section from "@/components/ui/Section";

import AdvantageCard from "./AdvantageCard";

import { advantages } from "@/lib/advantages";


export default function WhyBoruf(){


return (

<Section>


<Container>


<div
className="
mx-auto
max-w-3xl
text-center
"
>


<h2

className="
text-4xl
font-bold
text-white
"

>

Why Choose BORUF DIGITIZATION?

</h2>



<p

className="
mt-4
text-slate-300
"

>

We combine modern technology with local understanding
to create digital solutions that create real impact.

</p>


</div>




<div

className="
mt-12
grid
gap-6
md:grid-cols-2
"

>


{
advantages.map((item)=>(

<AdvantageCard

key={item.title}

{...item}

/>

))

}


</div>



</Container>


</Section>

)

}