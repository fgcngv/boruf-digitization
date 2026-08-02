

import Container from "@/components/ui/Container";

import Section from "@/components/ui/Section";

import IndustryCard from "./IndustryCard";
import { industries } from "@/lib/ndustries";

// import { industries } from "@/lib/industries";


export default function Industries(){


return (

<Section>


<Container>


<div
className="
max-w-3xl
mx-auto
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

Industries We Serve

</h2>



<p

className="
mt-4
text-slate-300
"

>

We create digital solutions designed
for organizations that want to grow
through technology.

</p>


</div>




<div

className="
mt-12
grid
gap-8
md:grid-cols-3
"

>

{

industries.map((industry)=>(

<IndustryCard

key={industry.title}

{...industry}

/>

))

}


</div>



</Container>


</Section>

)

}