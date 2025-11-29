// دالة التحكم في إظهار وإخفاء حقول الإدخال بناءً على الإطار المختار
function toggleFields() {
    const selectedRadio = document.querySelector('.framework-selector-buttons input[name="framework"]:checked');
    const selectedFramework = selectedRadio ? selectedRadio.value : '';

    document.getElementById('frameworkValueHolder').value = selectedFramework;

    const allFields = document.querySelectorAll('#promptForm .form-group');
    allFields.forEach(field => {
        field.classList.remove('visible-field');
        field.classList.add('hidden-field');
    });

    if (selectedFramework) {
        // إظهار الحقول التي تحتوي على الإطار المختار في خاصية data-frameworks
        const fieldsToShow = document.querySelectorAll(`[data-frameworks*="${selectedFramework}"]`);
        fieldsToShow.forEach(field => {
            field.classList.remove('hidden-field');
            field.classList.add('visible-field');
        });
    }
}

// دالة توليد الأمر الاحترافي
function generatePrompt() {
    const framework = document.getElementById('frameworkValueHolder').value; 
    let promptText = "";
    
    if (!framework) {
        alert("الرجاء اختيار منهجية بناء الأمر أولاً لبدء التوليد.");
        return;
    }

    const addField = (id, fullLabel) => {
        const value = document.getElementById(id).value.trim();
        if (value) {
            // إضافة مسافة سطرين قبل كل حقل جديد لتنظيم الأمر
            promptText += `\n\n--- ${fullLabel} ---\n${value}`; 
        }
    };

    let frameworkTitle = "";
    if (framework === 'Analysis') {
        frameworkTitle = "مهمة تحليل البيانات والمعلومات";
        promptText += `**[الإطار المختار: تحليل البيانات والمعلومات]**\n\n${frameworkTitle}`;
        addField('instructions', 'التوجيهات المحددة والمهمة');
        addField('context', 'السياق والخلفية');
        addField('inputData', 'البيانات المدخلة');
        addField('outputFormat', 'التنسيق النهائي المطلوب');
    } else if (framework === 'Agent') {
        frameworkTitle = "مهمة تحديد دور الخبير والوكيل"; // تم التعديل
        promptText += `**[الإطار المختار: تحديد دور الخبير والوكيل]**\n\n${frameworkTitle}`; // تم التعديل
        addField('role', 'الدور والصفة المحددة'); // تم التعديل
        addField('instructions', 'التوجيهات المحددة والمهمة');
        addField('context', 'السياق والخلفية');
        addField('examples', 'أمثلة للتحفيز القليل (Few-Shot Examples)');
        addField('constraints', 'القيود والشروط الإلزامية');
        addField('outputFormat', 'التنسيق النهائي المطلوب');
    } else if (framework === 'Content') {
        frameworkTitle = "مهمة توليد المحتوى المطلوب"; // تم التعديل
        promptText += `**[الإطار المختار: توليد المحتوى المطلوب]**\n\n${frameworkTitle}`; // تم التعديل
        addField('message', 'الفكرة الجوهرية للرسالة');
        addField('intention', 'الهدف من المحتوى');
        addField('context', 'السياق والخلفية');
        addField('rhythmStyle', 'النبرة والأسلوب');
        addField('outputFormat', 'التنسيق النهائي المطلوب');
    } else if (framework === 'Marketing') {
        frameworkTitle = "مهمة الحملات التسويقية والترويجية";
        promptText += `**[الإطار المختار: الحملات التسويقية والترويجية]**\n\n${frameworkTitle}`;
        addField('offer', 'المنتج أو الخدمة المُقدمة');
        addField('targetAudience', 'الجمهور المستهدف');
        addField('styleMarketing', 'الأسلوب التسويقي والنبرة العامة');
        addField('context', 'السياق والخلفية');
        addField('desiredResult', 'النتيجة المرجوة من الحملة');
        addField('constraints', 'القيود والشروط الإلزامية');
        addField('outputFormat', 'التنسيق النهائي المطلوب');
    }
    
    // إزالة الفواصل الأولية وغير المرغوب فيها
    promptText = promptText.trim().replace(/\n\n\n/g, '\n\n');

    document.getElementById('generatedPrompt').value = promptText.trim();
}

// ----------------------------------------
// وظائف التحكم (Copy, Clear, Export, Print, Share)
// ----------------------------------------

function copyPrompt() {
    const promptArea = document.getElementById('generatedPrompt');
    if (promptArea.value.trim() === "") {
        alert("لا يوجد أمر لنسخه.");
        return;
    }
    // استخدام API الحديث للنسخ (يفضل)
    navigator.clipboard.writeText(promptArea.value).then(() => {
        alert("تم نسخ الأمر الاحترافي بنجاح إلى الحافظة!");
    }).catch(err => {
        // في حال فشل API
        promptArea.select(); 
        document.execCommand('copy'); 
        alert("تم نسخ الأمر الاحترافي بنجاح!");
    });
}

function clearForm() {
    if (confirm("هل أنت متأكد من مسح جميع المدخلات والمخرجات؟")) {
        document.getElementById('promptForm').reset();
        document.getElementById('generatedPrompt').value = "";
        
        // مسح اختيار الـ Radio Button وإعادة تعيين الحقول
        const radioButtons = document.querySelectorAll('.framework-selector-buttons input[name="framework"]');
        radioButtons.forEach(radio => radio.checked = false);
        document.getElementById('frameworkValueHolder').value = "";

        toggleFields(); 
    }
}

function exportPrompt() {
    const promptText = document.getElementById('generatedPrompt').value;
    if (promptText.trim() === "") {
        alert("لا يوجد أمر لتصديره.");
        return;
    }
    const blob = new Blob([promptText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'AI_Prompt_Export.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function printPrompt() {
    const promptText = document.getElementById('generatedPrompt').value;
    if (promptText.trim() === "") {
        alert("لا يوجد أمر لطباعته.");
        return;
    }
    const printWindow = window.open('', '', 'height=600,width=800');
    printWindow.document.write('<html><head><title>طباعة الأمر</title>');
    printWindow.document.write('</head><body dir="rtl" style="font-family: Cairo, Arial, sans-serif; padding: 20px;">');
    printWindow.document.write('<h2>الأمر الاحترافي المُجهز</h2>');
    // استخدام <pre> للحفاظ على تنسيق الأسطر
    printWindow.document.write('<pre style="white-space: pre-wrap; word-wrap: break-word; font-size: 16px;">' + promptText + '</pre>');
    printWindow.document.write('</body></html>');
    printWindow.document.close();
    printWindow.print();
}

function sharePrompt() {
    const promptText = document.getElementById('generatedPrompt').value;
    if (promptText.trim() === "") {
        alert("لا يوجد أمر لمشاركته.");
        return;
    }

    if (navigator.share) {
        navigator.share({
            title: 'الأمر الاحترافي للذكاء الاصطناعي',
            text: promptText,
        }).then(() => {
            console.log('تمت المشاركة بنجاح!');
        }).catch(error => {
            console.log('فشلت المشاركة:', error);
            copyPrompt(); 
            alert("فشلت المشاركة. تم نسخ الأمر إلى الحافظة بدلاً من ذلك.");
        });
    } else {
        copyPrompt();
        alert("ميزة المشاركة المباشرة غير مدعومة في متصفحك. تم نسخ الأمر إلى الحافظة بدلاً من ذلك.");
    }
}

// تنفيذ دالة toggleFields عند تحميل الصفحة لضبط الحالة الأولية
window.onload = toggleFields;