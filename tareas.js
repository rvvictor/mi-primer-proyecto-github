function parseNumberList(rawText) {
    return rawText
        .split(",")
        .map((item) => item.trim())
        .filter((item) => item !== "")
        .map((item) => Number(item));
}

function hasInvalidNumbers(values) {
    return values.some((value) => Number.isNaN(value));
}

function readRequiredNumber(inputId) {
    const rawValue = document.getElementById(inputId).value.trim();

    if (rawValue === "") {
        return { ok: false, reason: "empty" };
    }

    const value = Number(rawValue);
    if (Number.isNaN(value)) {
        return { ok: false, reason: "invalid" };
    }

    return { ok: true, value };
}

document.getElementById("btnEj1").addEventListener("click", () => {
    const numeroData = readRequiredNumber("ej1Numero");
    const salida = document.getElementById("resEj1");

    if (!numeroData.ok) {
        salida.textContent = numeroData.reason === "empty" ? "El campo no puede estar vacio." : "Ingresa un numero valido.";
        return;
    }

    const numero = numeroData.value;
    if (Number.isNaN(numero)) {
        salida.textContent = "Ingresa un numero valido.";
        return;
    }

    salida.textContent = numero % 2 === 0 ? `El numero ${numero} es par.` : `El numero ${numero} es impar.`;
});

document.getElementById("btnEj2").addEventListener("click", () => {
    const numeroData = readRequiredNumber("ej2Numero");
    const salida = document.getElementById("resEj2");
    salida.innerHTML = "";

    if (!numeroData.ok) {
        salida.textContent = numeroData.reason === "empty" ? "El campo no puede estar vacio." : "Ingresa un numero valido.";
        return;
    }

    const numero = numeroData.value;

    const filas = [];
    for (let i = 1; i <= 10; i += 1) {
        filas.push(`<tr><td>${numero}</td><td>${i}</td><td>${numero * i}</td></tr>`);
    }

    salida.innerHTML = `
        <div class="table-responsive">
            <table class="table table-sm table-bordered mb-0">
                <thead>
                    <tr>
                        <th>Numero</th>
                        <th>Multiplicador</th>
                        <th>Resultado</th>
                    </tr>
                </thead>
                <tbody>
                    ${filas.join("")}
                </tbody>
            </table>
        </div>
    `;
});

document.getElementById("btnEj3").addEventListener("click", () => {
    const aData = readRequiredNumber("ej3A");
    const bData = readRequiredNumber("ej3B");
    const salida = document.getElementById("resEj3");

    if (!aData.ok || !bData.ok) {
        salida.textContent = "Completa ambos campos con numeros.";
        return;
    }

    const a = aData.value;
    const b = bData.value;

    if (Number.isNaN(a) || Number.isNaN(b)) {
        salida.textContent = "Ingresa ambos numeros correctamente.";
        return;
    }

    if (!Number.isInteger(a) || !Number.isInteger(b)) {
        salida.textContent = "Para este ejercicio usa numeros enteros.";
        return;
    }

    const veces = Math.abs(b);
    let producto = 0;
    for (let i = 0; i < veces; i += 1) {
        producto += a;
    }
    if (b < 0) {
        producto *= -1;
    }

    salida.textContent = `Producto mediante sumas: ${a} x ${b} = ${producto}`;
});

document.getElementById("btnEj4").addEventListener("click", () => {
    const nData = readRequiredNumber("ej4N");
    const raw = document.getElementById("ej4Secuencia").value;
    const salida = document.getElementById("resEj4");

    if (!nData.ok) {
        salida.textContent = nData.reason === "empty" ? "El campo n no puede estar vacio." : "Ingresa un valor de n valido.";
        return;
    }

    const n = nData.value;

    if (!Number.isInteger(n) || n <= 0) {
        salida.textContent = "Ingresa un valor de n valido (entero mayor que 0).";
        return;
    }

    const valores = parseNumberList(raw);
    if (valores.length !== n) {
        salida.textContent = `Debes ingresar exactamente ${n} numeros.`;
        return;
    }

    if (hasInvalidNumbers(valores)) {
        salida.textContent = "La secuencia contiene valores no numericos.";
        return;
    }

    let indiceMayor = 0;
    for (let i = 1; i < valores.length; i += 1) {
        if (valores[i] > valores[indiceMayor]) {
            indiceMayor = i;
        }
    }

    salida.textContent = `Mayor valor: ${valores[indiceMayor]} en la posicion ${indiceMayor + 1}.`;
});

document.getElementById("btnEj5").addEventListener("click", () => {
    const nData = readRequiredNumber("ej5N");
    const vectorA = parseNumberList(document.getElementById("ej5A").value);
    const vectorB = parseNumberList(document.getElementById("ej5B").value);
    const salida = document.getElementById("resEj5");

    if (!nData.ok) {
        salida.textContent = nData.reason === "empty" ? "El campo n no puede estar vacio." : "Ingresa un valor de n valido.";
        return;
    }

    const n = nData.value;

    if (!Number.isInteger(n) || n <= 0) {
        salida.textContent = "Ingresa un valor de n valido (entero mayor que 0).";
        return;
    }

    if (vectorA.length !== n || vectorB.length !== n) {
        salida.textContent = `Cada vector debe tener exactamente ${n} elementos.`;
        return;
    }

    if (hasInvalidNumbers(vectorA) || hasInvalidNumbers(vectorB)) {
        salida.textContent = "Los vectores solo deben contener numeros.";
        return;
    }

    const vectorC = [];
    for (let i = 0; i < n; i += 1) {
        vectorC.push(vectorA[i] + vectorB[i]);
    }

    salida.textContent = `Vector C: [${vectorC.join(", ")}]`;
});

document.getElementById("btnEj6").addEventListener("click", () => {
    const valores = parseNumberList(document.getElementById("ej6Secuencia").value);
    const salida = document.getElementById("resEj6");

    if (valores.length === 0) {
        salida.textContent = "Ingresa al menos un numero.";
        return;
    }

    if (hasInvalidNumbers(valores)) {
        salida.textContent = "La secuencia contiene valores no numericos.";
        return;
    }

    const suma = valores.reduce((acc, value) => acc + value, 0);
    const media = suma / valores.length;
    salida.textContent = `Media: ${media.toFixed(2)}`;
});

document.getElementById("btnEj7").addEventListener("click", () => {
    const valores = parseNumberList(document.getElementById("ej7Secuencia").value);
    const salida = document.getElementById("resEj7");

    if (valores.length === 0) {
        salida.textContent = "Ingresa al menos un numero.";
        return;
    }

    if (hasInvalidNumbers(valores)) {
        salida.textContent = "La secuencia contiene valores no numericos.";
        return;
    }

    const arregloA = [...valores];
    const ordenados = [...arregloA].sort((a, b) => a - b);
    salida.innerHTML = `
        <p class="mb-1"><strong>Arreglo A:</strong> [${arregloA.join(", ")}]</p>
        <p class="mb-0"><strong>En orden ascendente:</strong> [${ordenados.join(", ")}]</p>
    `;
});

document.getElementById("btnEj8").addEventListener("click", () => {
    const salida = document.getElementById("resEj8");
    const textos = document.getElementById("ej8Textos").value
        .split(",")
        .map((item) => item.trim())
        .filter((item) => item !== "");

    if (textos.length === 0) {
        salida.textContent = "Ingresa al menos un texto.";
        return;
    }

    const filas = textos
        .map((texto, index) => {
            return `<li>Texto ${index + 1}: "${texto}" | Longitud: ${texto.length} | MAYUS: ${texto.toUpperCase()} | minus: ${texto.toLowerCase()}</li>`;
        })
        .join("");

    salida.innerHTML = `<ul class="mb-0 ps-3">${filas}</ul>`;
});
