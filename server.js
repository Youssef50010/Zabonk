const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {
    let filename = process.cwd() + "/";
    if (req.url == "/") {
        filename += "index.html";
    } else if (req.url == "/create" && req.method == "POST") {
        let body = "";
        req.on("data", data => {
            body += data;
        });
        req.on("end", () => {
            body = JSON.parse(body);
            let Img = body.image;
            console.log(body);
            res.end(`
                <img src="${Img}" />
                <h2 >${body.name}</h2>
                <section>
                    <p class="p1" >${body.place}</p>
                    <p class="p2" >${body.number1}</p>
                </section>
            `);
        });
        return;
    } else {
        filename += req.url;
    }
    try {
        let page = fs.readFileSync(filename);
        res.end(page);
    } catch (e) {
        res.writeHead(404);
        res.end("Not Found: " + e);
    }
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
