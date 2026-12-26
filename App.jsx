const { useState, useEffect } = React;

function App() {
    const [lang, setLang] = useState("ar");
    const [plan, setplan] = useState("free");
    const [logo, setlogo] = useState(null);
    useEffect(() => {
        const realHeight = window.innerHeight;
        document.documentElement.style.setProperty("--vh", `${realHeight}px`);
    }, []);
    let year = new Date().getFullYear();
    function i18n(name) {
        return window.i18next.t(name);
    }
    function download() {
        const el = document.getElementById("image");
        if (!el || el.innerHTML.trim() === "") {
            Swal.fire("لسه بدري", "اعمل الكارت الاول وبعدين نزله", "info");
            return;
        }
        el.style.borderRadius = "0px";
        modernScreenshot
            .domToPng(el, {
                scale: 2
            })
            .then(dataUrl => {
                let a = document.createElement("a");
                a.download = "Logo_Card.png";
                a.href = dataUrl;
                document.body.appendChild(a);
                a.click();
                a.remove();
            })
            .catch(err => {
                console.log(err);
                Swal.fire("في مشكلة", err.message, "error");
            });
    }
    function practical() {
        const newLang = lang === "ar" ? "en" : "ar";
        window.i18next.changeLanguage(newLang);
        document.documentElement.dir = newLang === "ar" ? "rtl" : "ltr";
        setLang(newLang);
    }
    function Define_plan(money_plan) {
        Answer.removeClass(".free", "on");
        Answer.removeClass(".money", "on");
        setplan(money_plan);
        Answer.addClass(`.${money_plan}`, "on");
        if (money_plan == "money") {
            Swal.fire(i18n("info"), i18n("ques_info"), "info");
        }
    }
    async function create(plan2) {
        let shop = Answer.getvalue("name");
        let num1 = Answer.getvalue("number1");
        let location = Answer.getvalue("location");
        /* if (!logo || !shop || !num1 || !location || !logo) {
            Swal.fire("عنصر فارغ", "أملي كل العناصر", "error");
            return;
        } */
        if (plan2 == "free") {
            let data = {
                name: shop,
                number1: num1,
                place: location,
                image: logo,
                plan: plan2
            };
            const res = await fetch("/create", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            });
            let text = await res.text();
            Answer.html("image", text);
        } else {
            let item =
                "السلام عليكم \n أريد النسخة المدفوعة من موقع *زبونك - هوية محلك*";
            Answer.go(
                `https://wa.me/Joker.015?text=${encodeURIComponent(item)}`
            );
        }
    }
    return (
        <>
            <header id="header">
                <section>
                    <span>
                        <p>🏪</p>
                        {i18n("website")}
                    </span>
                    <button onClick={practical}>
                        {lang === "ar" ? "EN" : "عربي"}
                    </button>
                </section>
            </header>
            <main id="main">
                <section className="form">
                    <p>{i18n("welcome")}</p>
                    <span>
                        <p>{i18n("ques1")}</p>
                    </span>
                    <input id="name" placeholder="|" />
                    <span>
                        <p>{i18n("ques2")}</p>
                    </span>
                    <input id="number1" placeholder="|" />
                    <span>
                        <p>{i18n("ques3")}</p>
                    </span>
                    <input id="location" placeholder="|" />
                    <span>
                        <p>{i18n("ques4")}</p>
                    </span>
                    <input
                        id="file"
                        className="hidden"
                        type="file"
                        accept="image/*"
                        onChange={e => {
                            let file = e.target.files[0];
                            let reader = new FileReader();
                            reader.onload = () => setlogo(reader.result);
                            reader.readAsDataURL(file);
                        }}
                    />
                    <button
                        id="file"
                        onClick={() => {
                            Answer.getid("file").click();
                        }}
                    >
                        {i18n("answer1")}
                    </button>
                    <span>
                        <p>{i18n("ques5")}</p>
                    </span>
                    <section className="Paymentplan">
                        <button
                            onClick={() => Define_plan("free")}
                            className="free on"
                        >
                            {i18n("answer2")}
                            <br />
                            <p>{i18n("Description1")}</p>
                        </button>
                        <button
                            onClick={() => Define_plan("money")}
                            className="money"
                        >
                            {i18n("answer3")}
                            <br />
                            <p>{i18n("Description2")}</p>
                        </button>
                    </section>
                    <button id="make" onClick={() => create(plan)}>
                        {i18n("make")}
                    </button>
                </section>
                <section id="image"></section>
                <button onClick={() => download()} id="download_btn">
                    {i18n("download")}
                </button>
            </main>
            <footer id="footer">
                <span>
                    {i18n("footer")} &copy; {year} - {year + 1}
                </span>
            </footer>
        </>
    );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
