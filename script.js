let users = [
    {
        name: "Shilpa Chail",
        pic: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=1170&auto=format&fit=crop",
        bio: "silent chaos in a loud world | not for everyone"
    },
    {
        name: "Aarav Sharma",
        pic: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1170&auto=format&fit=crop",
        bio: "dream big, stay humble"
    },
    {
        name: "Riya Mehta",
        pic: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1170&auto=format&fit=crop",
        bio: "creating my own sunshine ☀️"
    },
    {
        name: "Kabir Singh",
        pic: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1170&auto=format&fit=crop",
        bio: "focused | fearless | free"
    },
    {
        name: "Ananya Patel",
        pic: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1170&auto=format&fit=crop",
        bio: "simplicity is my style"
    },
    {
        name: "Rohit Verma",
        pic: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=1170&auto=format&fit=crop",
        bio: "work hard, stay kind"
    },
    {
        name: "Neha Kapoor",
        pic: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=1170&auto=format&fit=crop",
        bio: "art, coffee & calm vibes"
    },
    {
        name: "Aditya Rao",
        pic: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1170&auto=format&fit=crop",
        bio: "progress over perfection"
    }
];

function showUsers(arr){
  arr.forEach(function(user){
     // create main card
const card = document.createElement("div");
card.className = "card";

// background image
const img = document.createElement("img");
img.src = user.pic;
img.alt = "";
img.className = "bg-img";

// blurred layer
const blurredLayer = document.createElement("div");
blurredLayer.style.backgroundImage= `url(${ user.pic})`;
blurredLayer.className = "blurred-layer";

// content div
const content = document.createElement("div");
content.className = "content";

// heading
const h3 = document.createElement("h3");
h3.innerText = user.name;

// paragraph
const p = document.createElement("p");
p.innerText =
  user.bio;
// append elements in correct order
content.appendChild(h3);
content.appendChild(p);

card.appendChild(img);
card.appendChild(blurredLayer);
card.appendChild(content);

// finally add card to document

document.querySelector(".cards").appendChild(card);

  });
}


showUsers(users);

let inp=document.querySelector(".inp");

inp.addEventListener("input", function(){
    let newusers= users.filter((user) =>{
        return user.name.startsWith(inp.value);
    });
     document.querySelector(".cards").innerHTML="";
    if(newusers.length===0){
    const msg = document.createElement("h2");
     msg.innerText="not found";
     msg.style.color="red";
     document.querySelector(".cards").appendChild(msg);
     
}
else{
   
    showUsers(newusers);
}
});
