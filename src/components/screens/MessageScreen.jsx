"use client"

import { useState } from "react"

export default function MessageScreen() {
    const [opened, setOpened] = useState(false)

    return (
        <div className="bg-[#fff8fc] p-7 rounded-[60px] drop-shadow-2xl min-w-48 w-full max-w-110 relative flex flex-col items-center gap-4 my-10">
            <div
                className="text-center">
                <h2
                    className="text-2xl md:text-3xl font-semibold text-primary text-center"
                >
                    A Special Message
                </h2>

                <p className="text-primary/70 text-sm">
                    Tap to open
                </p>
            </div>

            <div
                onClick={() => setOpened(!opened)}
                className={`card  relative h-71.25 w-full rounded-[40px] overflow-hidden shadow-inner cursor-pointer transition-all bg-linear-to-b from-white/80 to-pink-200 flex items-center justify-center max-w-71.25`}
            >
                <div className={`cover ${opened ? "opacity-0" : "opacity-100"} pointer-events-none z-10 bg-[#ffedea]!`} />

                <div className="relative px-6 h-56 overflow-y-auto text-foreground">
                Happiest Birthday Behn 🎉❤️💝
Thank you for always being there for me and remember that I am always there for you when you need me. You are my Best Friend and Best Sister ❤️. Life wouldn’t be the same without you 🥺. You are one of the best parts of my life 🥺. May you get lots of happiness 😊, love 💕, and success this year.
<br></br>
LOVE YOU BEHN ❤️💕💝<br></br>
Miss you ❣️❣️<br></br> Wishing you endless happiness, success, and all the sweet things life has to offer. 💗
                </div>
            </div>
        </div>
    )
}
