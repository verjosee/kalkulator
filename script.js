document.addEventListener('DOMContentLoaded', function() {
    const display = document.querySelector('.display');
    const buttons = document.querySelectorAll('.btn');
    
    let angkaPertama = '';
    let angkaKedua = '';
    let operasi = '';
    let resetDisplay = false;
    
    function updateDisplay() {
        display.textContent = angkaKedua || angkaPertama || '0';
    }
    
    function tambahDigit(digit) {
        if (resetDisplay) {
            angkaKedua = '';
            resetDisplay = false;
        }
        
        if (operasi) {
            angkaKedua += digit;
        } else {
            angkaPertama += digit;
        }
        
        updateDisplay();
    }
    
    function pilihOperasi(op) {
        if (angkaPertama === '') return;
        if (angkaKedua !== '') hitung();
        operasi = op;
        resetDisplay = true;
    }
    
    function hitung() {
        if (!angkaPertama || !angkaKedua || !operasi) return;
        
        const num1 = parseFloat(angkaPertama);
        const num2 = parseFloat(angkaKedua);
        let hasil;
        
        if (operasi === '+') hasil = num1 + num2;
        if (operasi === '−') hasil = num1 - num2;
        if (operasi === '×') hasil = num1 * num2;
        if (operasi === '÷') {
            if (num2 === 0) {
                alert('Tidak bisa membagi dengan nol!');
                hapusSemua();
                return;
            }
            hasil = num1 / num2;
        }
        
        angkaPertama = hasil.toString();
        angkaKedua = '';
        operasi = '';
        resetDisplay = true;
        updateDisplay();
    }
    
    function hapusSemua() {
        angkaPertama = '';
        angkaKedua = '';
        operasi = '';
        resetDisplay = false;
        updateDisplay();
    }
    
    function ubahTanda() {
        const angka = angkaKedua || angkaPertama;
        if (!angka) return;
        const hasil = -parseFloat(angka);
        if (angkaKedua) angkaKedua = hasil.toString();
        else angkaPertama = hasil.toString();
        updateDisplay();
    }
    
    function hitungPersen() {
        const angka = angkaKedua || angkaPertama || '0';
        const hasil = parseFloat(angka) / 100;
        if (angkaKedua) angkaKedua = hasil.toString();
        else angkaPertama = hasil.toString();
        updateDisplay();
    }
    
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            const tombol = this.textContent;
            
            if (!isNaN(tombol) || tombol === '.') tambahDigit(tombol);
            else if (tombol === 'AC') hapusSemua();
            else if (tombol === '+/-') ubahTanda();
            else if (tombol === '%') hitungPersen();
            else if (tombol === '+' || tombol === '−' || tombol === '×' || tombol === '÷') pilihOperasi(tombol);
            else if (tombol === '=') hitung();
            
            this.style.opacity = '0.7';
            setTimeout(() => this.style.opacity = '1', 100);
        });
    });
    
    updateDisplay();
});