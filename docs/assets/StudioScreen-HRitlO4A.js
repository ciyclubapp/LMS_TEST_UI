const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./ScratchWorkbench-BYmcKcqe.js","./index-tqiZ7Loh.js","./index-DWBr5i0f.css","./PythonWorkbench-BK2WbmMM.js"])))=>i.map(i=>d[i]);
import{C as e,a,b as n,d,o,t,v as i,y as s}from"./index-tqiZ7Loh.js";import{t as c}from"./PythonWorkbench-BK2WbmMM.js";var l=e(n(),1),u={"Blank page":`# Write your own program here
print("Hello!")
`,Flower:`import turtle

t = turtle.Turtle()
t.speed(0)
t.pensize(2)
for petal in range(36):
    t.color(["hotpink", "gold", "tomato"][petal % 3])
    t.circle(60)
    t.right(10)
`,"Rainbow spiral":`import turtle

t = turtle.Turtle()
t.speed(0)
t.pensize(4)
colours = ["red", "orange", "gold", "green", "blue", "purple"]
for i in range(48):
    t.color(colours[i % 6])
    t.forward(i * 4)
    t.right(61)
`,"Guess my number":`import random

secret = random.randint(1, 10)
guess = 0
while guess != secret:
    guess = int(input("Guess a number from 1 to 10: "))
    if guess < secret:
        print("Too small")
    elif guess > secret:
        print("Too big")
print("You got it!")
`,"Times table":`number = 7
for i in range(1, 11):
    print(number, "x", i, "=", number * i)
`},r=i(),f=l.lazy(()=>t(()=>import(`./ScratchWorkbench-BYmcKcqe.js`).then(e=>()=>({default:e.ScratchWorkbench})),__vite__mapDeps([0,1,2,3]),import.meta.url));function p({lab:e}){let[n,t]=l.useState(`Flower`),i=e.id===`python`;return r.jsxs(`div`,{className:`flex flex-1 flex-col px-3 pt-2 pb-4 sm:px-4`,children:[r.jsxs(s,{to:d.lab(e.id),className:`${o} self-start`,children:[r.jsx(a,{name:`back`}),` `,e.name]}),r.jsxs(`div`,{className:`mb-4 flex flex-wrap items-center gap-x-8 gap-y-3`,children:[r.jsx(`h1`,{className:`text-4xl font-black text-strong`,children:i?`Code studio`:`Block studio`}),i?r.jsx(`div`,{role:`group`,"aria-label":`Start from`,className:`flex flex-wrap gap-2.5`,children:Object.keys(u).map(e=>r.jsx(`button`,{type:`button`,"aria-pressed":e===n,onClick:()=>t(e),className:`min-h-11 cursor-pointer rounded-full px-4.5 pt-0.5 font-display text-[15px] font-extrabold ${e===n?`bg-lab text-on`:`bg-card text-strong hover:bg-card-2`}`,children:e},e))}):r.jsx(`p`,{children:`Make anything you like. Press Go to see it move.`})]}),r.jsx(`div`,{className:`grid min-h-[600px] flex-1 gap-3.5 ${i?`md:grid-cols-2`:`lg:grid-cols-[minmax(0,1.6fr)_minmax(320px,1fr)]`}`,children:i?r.jsx(c,{code:u[n],draftKey:`studio-${n}`,stage:!0},n):r.jsx(f,{start:`show`,draftKey:`studio-blocks`})})]})}export{p as default};