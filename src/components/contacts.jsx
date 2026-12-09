export function Contacts(){
    return(
        <div className="home-page relative z-10 flex w-full">
                <div className="flex flex-col items-center justify-center md:gap-3 lg:gap-6 px-4 text-center">
                    <h1 className="text-4xl md:text-7xl lg:text-9xl font-bold tracking-tighter">
                        Welcome
                    </h1>
                    <p className="text-lg md:text-4xl lg:text-6xl font-semibold tracking-tighter">

                            My name is Robert Fanzutti<br/>
                            Please take a look around my portfolio

                    </p>
                    <div className="underline text-lg md:text-2xl lg:text-3xl mt-5 flex flex-wrap justify-center gap-x-10 gap-y-3 md:gap-x-20 tracking-tighter">
                        <a href="https://github.com/RobbieFanz" target="_blank">GitHub</a>
                        <a href="https://www.linkedin.com/in/robert-fanzutti-2b04752a4/" target="_blank">LinkedIn</a>
                        <a href="mailto:fanzuttir@gmail.com">Email</a>
                    </div>
                </div>
            </div>
    )

}