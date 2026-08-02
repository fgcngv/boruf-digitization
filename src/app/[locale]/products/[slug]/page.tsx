

import { notFound } from "next/navigation";

import Link from "next/link";

import Container from "@/components/ui/Container";

import Section from "@/components/ui/Section";

import { products } from "@/lib/products";

import {
ArrowRight,
CheckCircle
} from "lucide-react";


interface Props {

params: {
slug: string;
};

}



export default async function ProductPage({
params
}: Props) {


const { slug } = await params;


const product = products.find(
(item)=> item.slug === slug
);



if(!product){

notFound();

}



return (

<main>


<Section>


<Container>


<div className="max-w-5xl">


{/* Header */}

<div>

<p
className="
text-blue-400
font-medium
"
>

BORUF DIGITIZATION PRODUCT

</p>



<h1

className="
mt-4
text-5xl
font-bold
text-white
"

>

{product.title}

</h1>



<p

className="
mt-6
text-xl
leading-8
text-slate-300
"

>

{product.description}

</p>



<Link

href="/en/contact"

className="
mt-8
inline-flex
items-center
rounded-xl
bg-blue-600
px-6
py-3
font-medium
text-white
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


</div>




{/* Features */}

<div

className="
mt-16
grid
gap-10
md:grid-cols-2
"

>


<div

className="
rounded-2xl
border
border-white/10
bg-white/5
p-8
"

>


<h2

className="
text-2xl
font-bold
text-white
"

>

Main Features

</h2>



<ul

className="
mt-6
space-y-4
"

>


{

product.features.map(
(feature)=>(


<li

key={feature}

className="
flex
items-center
gap-3
text-slate-300
"

>


<CheckCircle

className="
h-5
w-5
text-emerald-400
"

/>


{feature}


</li>


)

)


}


</ul>


</div>





<div

className="
rounded-2xl
border
border-white/10
bg-white/5
p-8
"

>


<h2

className="
text-2xl
font-bold
text-white
"

>

Benefits

</h2>



<ul

className="
mt-6
space-y-4
"

>


{

product.benefits.map(
(benefit)=>(


<li

key={benefit}

className="
flex
items-center
gap-3
text-slate-300
"

>


<CheckCircle

className="
h-5
w-5
text-blue-400
"

/>


{benefit}


</li>


)

)


}


</ul>


</div>



</div>


</div>


</Container>


</Section>


</main>

)

}