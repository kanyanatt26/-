document.addEventListener('DOMContentLoaded', () => {
    const inputValue = document.getElementById('inputValue');
    const fromUnitSelect = document.getElementById('fromUnit');
    const toUnitSelect = document.getElementById('toUnit');
    const convertButton = document.getElementById('convertButton');
    const resultDiv = document.getElementById('result');
    const explanationDiv = document.getElementById('calculationExplanation');
    const warningMessage = document.getElementById('warningMessage');
    const unitTypeList = document.querySelectorAll('.unit-type');
    const recentConversionsList = document.getElementById('recentConversionsList');

    const units = {
        'ความยาว': {
            'เมตร': 1,
            'เซนติเมตร': 0.01,
            'กิโลเมตร': 1000,
            'มิลลิเมตร': 0.001,
            'นิ้ว': 0.0254,
            'ฟุต': 0.3048,
            'หลา': 0.9144,
            'ไมล์': 1609.34
        },
        'น้ำหนัก': {
            'กิโลกรัม': 1,
            'กรัม': 0.001,
            'มิลลิกรัม': 0.000001,
            'ตัน': 1000,
            'ออนซ์': 0.0283495
        },
        'อุณหภูมิ': {
            'เซลเซียส': 1,
            'ฟาเรนไฮต์': 1,
            'เคลวิน': 1
        },
        'ปริมาตร': {
            'ลิตร': 1,
            'มิลลิลิตร': 0.001,
            'แกลลอน': 3.78541
        },
        'เวลา': {
            'วินาที': 1,
            'นาที': 60,
            'ชั่วโมง': 3600,
            'วัน': 86400
        },
        'พื้นที่': {
            'ตารางเมตร': 1,
            'ตารางกิโลเมตร': 1000000,
            'ไร่': 1600,
            'งาน': 400
        }
    };

    let activeUnitType = 'ความยาว';

    function typeText(element, text, speed = 25) {
        element.textContent = '';
        let i = 0;
        function typing() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(typing, speed);
            }
        }
        typing();
    }

    function loadUnits(unitType) {
        fromUnitSelect.innerHTML = '';
        toUnitSelect.innerHTML = '';
        const unitData = units[unitType];

        if (!unitData) return;

        for (const unit in unitData) {
            const optionFrom = document.createElement('option');
            optionFrom.value = unit;
            optionFrom.textContent = unit;
            fromUnitSelect.appendChild(optionFrom);

            const optionTo = document.createElement('option');
            optionTo.value = unit;
            optionTo.textContent = unit;
            toUnitSelect.appendChild(optionTo);
        }
    }

    function convert() {
        const value = parseFloat(inputValue.value);
        const fromUnit = fromUnitSelect.value;
        const toUnit = toUnitSelect.value;

        if (isNaN(value)) {
            resultDiv.textContent = 'กรุณาใส่ตัวเลข';
            typeText(explanationDiv, 'โปรดป้อนค่าและเลือกหน่วยเพื่อดูวิธีการคำนวณ');
            return;
        }

        let result;
        let explanationText = '';
        const fromFactor = units[activeUnitType][fromUnit];
        const toFactor = units[activeUnitType][toUnit];

        if (activeUnitType === 'อุณหภูมิ') {
            if (fromUnit === toUnit) {
                result = value;
                explanationText = 'หน่วยเหมือนกัน ไม่ต้องแปลง';
            } else if (fromUnit === 'เซลเซียส' && toUnit === 'ฟาเรนไฮต์') {
                result = (value * 9 / 5) + 32;
                explanationText = `${value}°C = (${value} × 9/5) + 32 = ${result.toFixed(2)}°F`;
            } else if (fromUnit === 'ฟาเรนไฮต์' && toUnit === 'เซลเซียส') {
                result = (value - 32) * 5 / 9;
                explanationText = `${value}°F = (${value} - 32) × 5/9 = ${result.toFixed(2)}°C`;
            } else if (fromUnit === 'เซลเซียส' && toUnit === 'เคลวิน') {
                result = value + 273.15;
                explanationText = `${value}°C = ${value} + 273.15 = ${result.toFixed(2)} K`;
            } else if (fromUnit === 'เคลวิน' && toUnit === 'เซลเซียส') {
                result = value - 273.15;
                explanationText = `${value} K = ${value} - 273.15 = ${result.toFixed(2)}°C`;
            } else if (fromUnit === 'ฟาเรนไฮต์' && toUnit === 'เคลวิน') {
                result = ((value - 32) * 5 / 9) + 273.15;
                explanationText = `${value}°F = (${value} - 32) × 5/9 + 273.15 = ${result.toFixed(2)} K`;
            } else if (fromUnit === 'เคลวิน' && toUnit === 'ฟาเรนไฮต์') {
                result = ((value - 273.15) * 9 / 5) + 32;
                explanationText = `${value} K = (${value} - 273.15) × 9/5 + 32 = ${result.toFixed(2)}°F`;
            }
        } else {
            result = (value * fromFactor) / toFactor;
            
            const directFactor = fromFactor / toFactor;
            
            // ปรับปรุงคำอธิบายให้ถูกต้องและเข้าใจง่ายยิ่งขึ้น
            if (directFactor >= 1) {
                explanationText = `
                    จาก ${value} ${fromUnit} ไปยัง ${toUnit}\n
                    เนื่องจาก 1 ${fromUnit} มีค่าเท่ากับ ${directFactor.toFixed(4)} ${toUnit}\n
                    ดังนั้น ${value} ${fromUnit} = ${value} × ${directFactor.toFixed(4)} = ${result.toFixed(4)} ${toUnit}
                `;
            } else {
                 const inverseFactor = 1 / directFactor;
                 explanationText = `
                    จาก ${value} ${fromUnit} ไปยัง ${toUnit}\n
                    เนื่องจาก 1 ${toUnit} มีค่าเท่ากับ ${inverseFactor.toFixed(4)} ${fromUnit}\n
                    ดังนั้น ${value} ${fromUnit} = ${value} ÷ ${inverseFactor.toFixed(4)} = ${result.toFixed(4)} ${toUnit}
                `;
            }
        }
        
        resultDiv.textContent = result.toFixed(4);
        typeText(explanationDiv, explanationText.trim());

        saveRecentConversion(value, fromUnit, result.toFixed(4), toUnit);
    }

    function saveRecentConversion(value, fromUnit, result, toUnit) {
        const recentConversions = JSON.parse(localStorage.getItem('recentConversions')) || [];
        const newConversion = { value, fromUnit, result, toUnit };
        recentConversions.unshift(newConversion);
        if (recentConversions.length > 5) {
            recentConversions.pop();
        }
        localStorage.setItem('recentConversions', JSON.stringify(recentConversions));
        renderRecentConversions();
    }

    function renderRecentConversions() {
        const recentConversions = JSON.parse(localStorage.getItem('recentConversions')) || [];
        recentConversionsList.innerHTML = '';
        if (recentConversions.length === 0) {
            recentConversionsList.innerHTML = '<p>ไม่มีการแปลงล่าสุด</p>';
            return;
        }

        recentConversions.forEach(item => {
            const p = document.createElement('p');
            p.className = 'recent-item';
            p.textContent = `${item.value} ${item.fromUnit} -> ${item.result} ${item.toUnit}`;
            recentConversionsList.appendChild(p);
        });
    }

    unitTypeList.forEach(type => {
        type.addEventListener('click', () => {
            unitTypeList.forEach(item => item.classList.remove('active'));
            type.classList.add('active');
            activeUnitType = type.dataset.type;
            loadUnits(activeUnitType);
        });
    });

    inputValue.addEventListener('input', () => {
        const value = parseFloat(inputValue.value);
        if (value > 1000000000) {
            warningMessage.textContent = 'ตัวเลขเยอะเกินไป!';
        } else {
            warningMessage.textContent = '';
        }
    });
    
    const swapIcon = document.querySelector('.swap-icon');
    swapIcon.addEventListener('click', () => {
        const temp = fromUnitSelect.value;
        fromUnitSelect.value = toUnitSelect.value;
        toUnitSelect.value = temp;
    });

    convertButton.addEventListener('click', convert);

    loadUnits(activeUnitType);
    renderRecentConversions();
});