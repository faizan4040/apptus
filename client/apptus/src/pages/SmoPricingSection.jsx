import { motion } from "framer-motion"
import { FaCheckCircle } from "react-icons/fa"

const plans = [

{
name:"Basic Package",
price:"₹14000",
desc:"Perfect for Startups & Small Businesses",
features:[
"Platform Management (Choose 1 Platform)",
"8-10 Custom Posts Per Month",
"Basic Graphic Design",
"Hashtag Research & Optimization",
"Monthly Performance Report",
"Basic Audience Engagement"
]
},

{
name:"Standard Package",
price:"₹25000",
desc:"Ideal for Growing Brands",
popular:true,
features:[
"Platform Management (Up to 2 Platforms)",
"12-16 Custom Posts Per Month",
"Professional Graphic Design & Videos",
"Hashtag & Keyword Strategy",
"Targeted Audience Engagement",
"1 Paid Ads Campaign Setup",
"Bi-Weekly Performance Report",
"Competitor Analysis"
]
},

{
name:"Premium Package",
price:"₹40000",
desc:"Best for Established Brands & Enterprises",
features:[
"Platform Management (Up to 4 Platforms)",
"20+ Custom Posts Per Month",
"Advanced Graphic Design, Videos & Animations",
"In-Depth Hashtag & Trend Strategy",
"Full Community Management",
"Multiple Paid Ads Campaign Setup",
"Influencer Collaboration",
"Weekly Analytics Report",
"Dedicated Account Manager"
]
}

]

export default function SmoPricingSection(){

return(

<section className="py-32 bg-[#f7f8fa] relative overflow-hidden">

<div className="absolute -top-20 -right-20 w-96 h-96 bg-fuchsia-300 rounded-full blur-[140px] opacity-30"></div>

<div className="max-w-6xl mx-auto px-6">

{/* HEADING */}
<div className="text-center mb-20">

<p className="text-fuchsia-600 uppercase tracking-widest text-sm mb-2">
ZECTAGON SMO PLANS
</p>

<h2 className="text-4xl md:text-5xl font-bold mb-4">
Our SMO Affordable Packages
</h2>

<p className="text-gray-500 max-w-2xl mx-auto">
From engaging content creation to targeted ad campaigns,
our packages cover everything you need to amplify your
voice across all social platforms.
</p>

</div>

{/* PRICING CARDS */}
<div className="grid md:grid-cols-3 gap-10">

{plans.map((plan,i)=>(

<motion.div
key={i}
initial={{y:60,opacity:0}}
whileInView={{y:0,opacity:1}}
transition={{delay:i*0.2}}
whileHover={{y:-12}}
className={`relative p-10 rounded-[40px] 
bg-white/80 backdrop-blur-xl
shadow-[0_20px_60px_rgba(0,0,0,0.06)]
border ${plan.popular?"border-fuchsia-500 scale-105":"border-gray-100"}
transition duration-500 overflow-hidden`}
>

{/* POPULAR TAG */}
{plan.popular && (
<div className="absolute top-6 right-6 text-xs bg-fuchsia-600 text-white px-3 py-1 rounded-full">
Most Popular
</div>
)}

<h3 className="text-xl font-semibold mb-1">
{plan.name}
</h3>

<p className="text-gray-500 text-sm mb-6">
{plan.desc}
</p>

<motion.h2
initial={{scale:0}}
whileInView={{scale:1}}
transition={{type:"spring",stiffness:120}}
className="text-4xl font-bold mb-1"
>
{plan.price}
</motion.h2>

<p className="text-gray-400 text-sm mb-6">
PER MONTH
</p>

<ul className="space-y-3 mb-8">

{plan.features.map((item,index)=>(

<li key={index} className="flex gap-3 text-sm text-gray-600">

<FaCheckCircle className="text-fuchsia-600 mt-1" />

{item}

</li>

))}

</ul>

<button className={`w-full py-3 rounded-full text-sm font-medium
${plan.popular?
"bg-fuchsia-600 text-white hover:bg-fuchsia-700":
"border border-fuchsia-600 text-fuchsia-600 hover:bg-fuchsia-600 hover:text-white"}
transition`}
>

GET STARTED NOW

</button>

</motion.div>

))}

</div>

</div>

</section>

)
}
