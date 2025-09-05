const pool = require("../../Config/db_pool");
const { FormFileData } = require("../Helper/Utils");
const { ValidateHeader } = require("../Helper/ValidationHelper");

exports.UploadEmployeeDocument = async (req, res) => {
    var todayDate = new Date().toISOString().slice(0, 10);
    var randomNumber = Math.floor(Math.random() * 1000);
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;

    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }
    const { success, upload, message } = await FormFileData(`company_${company_id}/employee_documents`, 'employee_document', `employee_document_${todayDate}_${randomNumber}`);

    upload(req, res, async (err) => {
        if (err) {
            return res.status(200).json({ success: false, message: 'Document upload failed' });
        }
        var fields = {
            employee_document_id: req.body.employee_document_id,
            employee_document: req.file.filename,
            employee_document_uid: req.body.employee_document_uid,
            created_date: todayDate,
            employee_document_status: 1,
        };

        var query = "UPDATE employees__documents SET ? WHERE employee_document_id = ?";
        var cond = [fields, fields.employee_document_id];
        var success_msg = "Document has been uploaded";
        await pool.query(query, cond);
        return res.status(200).json({ success: true, message: success_msg });
    });
}

exports.VerifyDocument = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;

    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }
    try {
        
        var todayDate = new Date().toISOString().slice(0, 10);
        await pool.query('UPDATE employees__documents SET employee_document_status = 2, verified_by = ?, verified_date = ? WHERE employee_document_id = ?', [user_id, todayDate, req.body.employee_document_id]);
        var document_verification_status = await CheckVerifyDocumentStatus(req.body.employee_id);
        await pool.query('UPDATE employees SET document_verification_status = ? WHERE employee_id = ?', [document_verification_status, req.body.employee_id]);
        return res.json({ success: true, message: "Document has been verified", document_verification_status:[document_verification_status, req.body.employee_id] });

    } catch (err) {
        console.log(err);
        return res.json({ success: false, message: 'Something went wrong, try again' });
    }
}

CheckVerifyDocumentStatus = async (employee_id) => {
    var employee_document_status = 0;

    try{
        var rows = await pool.query("SELECT employee_document_status FROM employees__documents WHERE employee_id = ?  GROUP BY employee_document_status ", [employee_id]);
        rows = rows[0];
        const employeeDocumentStatusArray = rows.map((row) => row.employee_document_status);
        // return employeeDocumentStatusArray;
        if(employeeDocumentStatusArray.includes(3)){
            return 3;
        }else if(employeeDocumentStatusArray.includes(1)){
            return 1;
        }else if(employeeDocumentStatusArray.includes(0)){
            return 0;
        }else{
            return 2;
        }

    }catch(err){
        return employee_document_status;
    }
}

exports.UnVerifyDocument = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;

    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }
    try {
        await pool.query('UPDATE employees__documents SET employee_document_status = 0 WHERE employee_document_id = ?', [req.body.employee_document_id]);
        return res.json({ success: true, message: "Document has been UnVerified !!" });

    } catch (err) {
        console.log(err);
        return res.json({ success: false, message: 'Something went wrong, try again' });
    }
}



exports.RemarkDocument = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;

    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }
    try {
        await pool.query('UPDATE employees__documents SET employee_document_status = 3, document_remark = ? WHERE employee_document_id = ?', [req.body.document_remark, req.body.employee_document_id]);
        return res.json({ success: true, message: "Document has been remarked" });

    } catch (err) {
        console.log(err);
        return res.json({ success: false, message: 'Something went wrong, try again' });
    }
}
