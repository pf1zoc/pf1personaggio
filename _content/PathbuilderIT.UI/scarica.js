// Salva un file generato dall'app (es. la scheda PDF) con il download del browser.
export function scarica(nome, tipo, dati) {
    const blob = new Blob([dati], { type: tipo });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = nome;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
}
