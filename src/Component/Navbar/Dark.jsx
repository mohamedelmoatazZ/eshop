import React from "react";
import LightButtom from "../../assets/website/light-mode-button.png";
import DarkButtom from "../../assets/website/dark-mode-button.png";

function Dark() {
    const [theme, setTheme] = React.useState(
        localStorage.getItem("theme") ? localStorage.getItem("theme") : "light"
    );

    const element = document.documentElement;
    console.log(element)

    React.useEffect(() => {
        localStorage.setItem("theme", theme)

        if (theme === "dark") {
            element.classList.add("dark")
            element.classList.add("dark")
        } else {
            element.classList.remove("light")
            element.classList.remove("dark")
        }
    }
    )
    return (
        <div className="relative">
            <img
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                src={LightButtom}
                alt="LightButtom"
                className={`w-12 cursor-pointer absolute right-0 z-10 ${theme === "dark" ? "opacity-0" : "opacity-100"
                    }
                 transition-all duration-300
                `}
            />

            <img
                src={DarkButtom}
                alt="DarkButtom"
                className={`w-12 cursor-pointer`}
            />
        </div>
    );
}

export default Dark;
