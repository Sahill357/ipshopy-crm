const pool = require("../../Config/db_pool");
const { globle } = require('../../Config/globle');
const { paggingQuery } = require("../Helper/QueryHelper");
const { ValidateHeader, ValidateAlphabets, ValidateNumber, ValidateMobileNumber, ValidateEmail, ValidateDescription,ValidateEmployeeRefCode } = require("../Helper/ValidationHelper");
// const admin = require('firebase-admin');
var html_to_pdf = require('html-pdf-node');
const { Transporter } = require("../Helper/Utils");



exports.CreateEmployee = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;
    var salary_heads = req.body.salary_head;
    var salary_statutory = req.body.salary_statutory;
    var letters = req.body.required_letters;

    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }
    try {
        if (!ValidateEmployeeRefCode(req.body.employee_code)) {
            return res.status(200).json({ success: false, message: 'Required Valid Employee Code', });
        }
        if (!ValidateAlphabets(req.body.employee_name)) {
            return res.status(200).json({ success: false, message: 'Required Valid Name', });
        }
        if (!ValidateMobileNumber(req.body.employee_mobile_number)) {
            return res.status(200).json({ success: false, message: 'Required Valid Mobile Number', });
        }
        if (!ValidateEmail(req.body.employee_email_address)) {
            return res.status(200).json({ success: false, message: 'Required Valid Email Address', });
        }
        if (!ValidateDescription(req.body.employee_address)) {
            return res.status(200).json({ success: false, message: 'Required Valid Employee Address', });
        }

        var fields = {
            company_id: company_id,
            employee_code: req.body.employee_code,
            employee_name: req.body.employee_name,
            employee_mobile_number: req.body.employee_mobile_number,
            employee_email_address: req.body.employee_email_address,
            employee_address: req.body.employee_address,
            gross: req.body.gross,
            cts: req.body.ctc,
            login_id: req.body.employee_mobile_number,
            login_password: Math.floor(Math.random() * 90000) + 10000,
            designation_id: req.body.designation_id,
            grade_id: req.body.grade_id,
            department_id: req.body.department_id,
            location_id: req.body.location_id,
            employee_joining_date: req.body.employee_joining_date,
        };
        var login_id = fields.login_id;
        var login_password = fields.login_password;

        var doc_query = `INSERT INTO employees__documents  (employee_id, employee_document_type_id) VALUES (?, ?)`;
        var documents = req.body.required_documents.split(',');
        
        var sal_head_query = `INSERT INTO employees__salary_heads (employee_id, company_id, company_salary_head_id, amount, created_by, created_date) VALUES (?, ?, ?, ?, ?, ?)`;


        var sal_statutory_query = `INSERT INTO employees__salary_statutory (employee_id, company_id, company_salary_statutory_id, employee_salary_statutory_employee_contribution, employee_salary_statutory_employer_contribution, created_by, created_date) VALUES (?, ?, ?, ?, ?, ?, ?)`;
        var letters_query = `INSERT INTO employees__letters (employee_id, company_id, company_letter_id, employee_letter_content, employee_letter_status,  created_by, created_date) VALUES (?, ?, ?, ?, ?, ?, ?)`;



        if (req.body.employee_id) {
            fields.updated_by = user_id;
            fields.updated_date = globle.current_date;

            var query = `UPDATE employees  SET ? WHERE employee_id = ?`;
            var cond = [fields, req.body.employee_id];
            await pool.query(query, cond);

            for (var i = 0; i < documents.length; i++) {
                await pool.query(doc_query, [req.body.employee_id, documents[i]]);
            }
            for (var i = 0; i < salary_heads.length; i++) {
                await pool.query(sal_head_query, [req.body.employee_id, salary_heads[i]]);
            }

            for (var i = 0; i < salary_statutory.length; i++) {
                await pool.query(sal_statutory_query, [req.body.employee_id, salary_statutory[i]]);
            }

            var success_msg = "Employee has been updated";
            return res.status(200).json({ success: true, message: success_msg, });

        } else {

            fields.created_by = user_id;
            fields.created_date = globle.current_date;
            var query = `INSERT INTO employees  SET ?`;
            var cond = [fields];
            var success_msg = "Employee has been created";
            var result = await pool.query(query, cond);


            for (var i = 0; i < documents.length; i++) {
                await pool.query(doc_query, [result[0].insertId, documents[i]]);
            }
            for (var i = 0; i < salary_heads.length; i++) {
                await pool.query(sal_head_query, [result[0].insertId, company_id, salary_heads[i].company_salary_head_id, salary_heads[i].amount, user_id, globle.current_date]);
            }

            for (var i = 0; i < salary_statutory.length; i++) {
                await pool.query(sal_statutory_query, [result[0].insertId, company_id, salary_statutory[i].company_salary_statutory_id, salary_statutory[i].employee_contribution, salary_statutory[i].employer_contribution, user_id, globle.current_date]);
            }
            letters = letters.split(',');
            let options = { format: 'A4' };
            process.env.PUPPETEER_EXECUTABLE_PATH = '/snap/bin/chromium';
            var attachments = [];
            for (var i = 0; i < letters.length; i++) {
                var letter_content = await LetterRender(result[0].insertId, letters[i]);
                var letterdetails = await pool.query(`SELECT *,CONCAT('${globle.base_server_file_url}company_${company_id}/company_letterheads/', company_letter_head)
                as letterhead_url FROM companies__letters RIGHT JOIN companies__letter_heads ON  companies__letter_heads.company_letter_head_id=companies__letters.company_letter_head_id WHERE company_letter_id = ? `, [letters[i]]);
                var letter_head_markings = letterdetails[0][0].markings.split(',');
                const html_content = `
                <img src='${letterdetails[0][0].letterhead_url}' style='width: 220mm; margin-left:-5mm; height: 280mm; position:absolute' />
                
                <div style='margin-top: ${letter_head_markings[0]}mm; margin-bottom: ${letter_head_markings[1]}mm; margin-left: ${letter_head_markings[2]}mm; margin-right: ${letter_head_markings[3]}mm; position:absolute'>
                    
                    <p>${letter_content}</p>
                </div>
                    `;
                let file = { content: html_content };
                var pdfBuffer = await html_to_pdf.generatePdf(file, options);

                attachments.push({ filename: `${letterdetails[0][0].company_letter_title}.pdf`, content: pdfBuffer })
                await pool.query(letters_query, [result[0].insertId, company_id, letters[i], letter_content, 0, user_id, globle.current_date]);
            }
            var transporter = Transporter();
            const info = await transporter.sendMail({
                from: 'Talentco HR ERP" <dualsysrnd@gmail.com>',
                to: req.body.employee_email_address,
                subject: "Hello, " + req.body.employee_name,
                text: " ",
                html: `We welcome you , <br /> 
                following are your login credentials: <br />
                Login ID: <b>${login_id}</b> <br />
                Login Password: <b>${login_password}</b> <br />
                login to this portal and complete your required induction process<br />
                letters attached with this e-mail.`,
                attachments: [{ filename: `${letterdetails[0][0].company_letter_title}.pdf`, content: pdfBuffer }],
            });

            return res.status(200).json({ success: true, message: success_msg, });
        }
    } catch (err) {
        console.log(err);
        return res.status(200).json({ 'success': false, error: err });
    }
}



LetterRender = async (employee_id, company_letter_id) => {
    var letters = await pool.query(`SELECT company_letter_content FROM companies__letters WHERE company_letter_id = ?`, [company_letter_id]);
    var query = `SELECT * FROM employees 
                LEFT JOIN companies__designations ON companies__designations.designation_id = employees.designation_id 
                LEFT JOIN companies__departments ON companies__departments.department_id = employees.department_id 
                LEFT JOIN companies__grades ON companies__grades.grade_id = employees.grade_id 
                LEFT JOIN companies__locations ON companies__locations.location_id = employees.location_id 
                 WHERE employee_id = ?`;
    var employee = await pool.query(query, [employee_id])
    employee = employee[0][0];
    var letter_content = letters[0][0].company_letter_content;
    for (const key in employee) {
        const value = employee[key];

        letter_content = letter_content.replaceAll('##' + key + '##', value);
    }
    return letter_content;

}

exports.DeleteEmployee = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;
    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }

    try {
        if (!req.body.employee_id) {
            return res.status(400).json({ 'success': false, message: 'Employee ID is requested !!' });
        }
        if (req.body.employee_id) {
            var query = `DELETE FROM employees WHERE employee_id = ?`;
            await pool.query(query, [req.body.employee_id]);
        }
        return res.status(200).json({ 'success': true, message: 'Employee has been deleted' });
    } catch (err) {
        return res.status(500).json({ 'success': false, error: err });
    }
};

exports.GetEmployees = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;
    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }
    // try {
    var query_count = `SELECT   COUNT(*) AS total_records FROM employees `;

    var query = `SELECT * FROM employees`;
    var condValues = new Array();
    var condCols = new Array();

    condCols.push('activated = ?');
    condValues.push('1');
    // if(req.query.published){
    //     condCols.push('published = ?');
    //     condValues.push(masters__courses.req.query.published);
    // }


    if (req.query.from_date && req.query.to_date) {
        condCols.push(`employees.created_date BETWEEN ? AND ?`);
        condValues.push(req.query.from_date);
        condValues.push(req.query.to_date);
    }

    if (req.query.keyword) {
        condCols.push(`employees.employee_name LIKE ?`);
        condValues.push(`%${req.query.keyword}%`);
    }
    if (condCols.length > 0) {
        query += " WHERE " + condCols.join(' AND ');
        query_count += " WHERE " + condCols.join(' AND ');
    }

    query += " LIMIT ?, ?";

    // return res.status(200).json(query_count);
    var response = await paggingQuery(query_count, query, condValues, req.query.limit, req.query.page);
    return res.status(200).json(response);
    // }catch (err) {
    //     return res.json({ success: false, message: `An Error Occurred`, error: err });
    // }
};

exports.GetEmployeeInfo = async (req, res) => {
    if (!req.query.employee_id) {
        return res.json({ success: false, message: `Employees ID required` });
    }
    var query = `SELECT * FROM employees WHERE employee_id = ?`;
    var results = await pool.query(query, [req.query.employee_id]);

    return res.status(200).json({ success: true, data: results[0], });
};


exports.GetCompanyEmployeeDocumentType = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;
    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }
    var query = 'SELECT * FROM `companies__employee_document_types` WHERE company_id = ?  ';
    var documents = await pool.query(query, [company_id]);


    return res.status(200).json({ success: true, data: documents[0], });
};

exports.GetMasters = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;

    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }


    try {
        const designation = await pool.query(`SELECT * FROM companies__designations WHERE company_id = ?`, [company_id]);
        const department = await pool.query(`SELECT * FROM companies__departments WHERE company_id = ?`, [company_id]);
        const location = await pool.query(`SELECT * FROM companies__locations WHERE company_id = ?`, [company_id]);
        const grades = await pool.query(`SELECT * FROM companies__grades WHERE company_id = ?`, [company_id]);

        return res.json({ success: true, data: { 'designation': designation[0], 'department': department[0], 'location': location[0], 'grades': grades[0] } });

    } catch (err) {
        console.log(err);
        return res.json({ success: false, message: 'Something went wrong, try again' });
    }
}


exports.GetProfile = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var employee_id = header.employee_id;

    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }

    try {

        var doc_query = `
            SELECT
                employees__documents.employee_document_id,
                companies__employee_document_types.employee_document_type_title,
                employees__documents.document_remark,
                employee_document_status,
                CASE
                    WHEN employee_document_status = 0 THEN 'Pending'
                    WHEN employee_document_status = 1 THEN 'Uploaded'
                    WHEN employee_document_status = 2 THEN 'Verified'
                    WHEN employee_document_status = 3 THEN 'Remark'
                    ELSE 'Unknown'
                END AS document_status_label,
                CASE
                    WHEN employee_document_status = 0 THEN 'warning'
                    WHEN employee_document_status = 1 THEN 'info'
                    WHEN employee_document_status = 2 THEN 'success'
                    WHEN employee_document_status = 3 THEN 'danger'
                    ELSE 'warning'
                END AS document_status_color,
                CONCAT('${globle.base_server_file_url}company_${company_id}/employee_documents/', employee_document) AS employee_document_url
            FROM employees__documents
            RIGHT JOIN companies__employee_document_types ON
                companies__employee_document_types.employee_document_type_id =
                employees__documents.employee_document_type_id
            WHERE employee_id = ?;
        `;

        // var let_query = `
        //     SELECT
        //         employees__letters.created_date,
        //         employee_id,
        //         company_letter_title,
        //         employee_letter_content,
        //         employees__letters.company_letter_id,
        //         employee_letter_id,
        //         employee_letter_status
        //     FROM employees__letters
        //     RIGHT JOIN companies__letters ON employees__letters.employee_id
        //     WHERE employee_id = ?
        //     GROUP BY employee_letter_id;
        // `;

        var let_query = `
    SELECT
        employees__letters.created_date,
        employee_id,
        MAX(company_letter_title) AS company_letter_title,
        employee_letter_content,
        employees__letters.company_letter_id,
        employee_letter_id,
        employee_letter_status
    FROM employees__letters
    RIGHT JOIN companies__letters ON employees__letters.employee_id
    WHERE employee_id = ?
    GROUP BY employees__letters.created_date,
        employee_id,
        employee_letter_content,
        employees__letters.company_letter_id,
        employee_letter_id,
        employee_letter_status;
`;


        var salHead_query = `
            SELECT * 
            FROM companies__salary_heads AS company_heads 
            RIGHT JOIN employees__salary_heads AS employee_heads 
            ON company_heads.company_salary_head_id = employee_heads.company_salary_head_id 
            WHERE employee_heads.employee_id= ?;
        `;
        var salSalary_query = `
            SELECT * 
            FROM companies__salary_statutory AS company_statutory 
            RIGHT JOIN employees__salary_statutory AS employee_statutory 
            ON company_statutory.company_salary_statutory_id = employee_statutory.company_salary_statutory_id 
            WHERE employee_statutory.employee_id= ? ;
        `;

        const employee = await pool.query(`SELECT * FROM employees WHERE employee_id = ?`, [req.query.employee_id]);
        const documents = await pool.query(doc_query, [req.query.employee_id]);
        const letters = await pool.query(let_query, [req.query.employee_id]);
        const salHeadData = await pool.query(salHead_query, [req.query.employee_id]);
        const salSalaryData = await pool.query(salSalary_query, [req.query.employee_id]);
        return res.json({
            success: true,
            data: {
                'employee': employee[0][0],
                'documents': documents[0],
                'letters': letters[0],
                "salary_head": salHeadData[0],
                "salary_statutory": salSalaryData[0]
            }
        });

    } catch (err) {
        console.log(err);
        return res.json({ success: false, message: 'Something went wrong, try again',err:err });
    }
};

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


exports.AcceptRejectLetter = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;

    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }
    try {
        console.log("request body ==>", req.body);
        await pool.query('UPDATE employees__letters SET employee_letter_status = ? , employee_letter_remark = ? WHERE employee_letter_id = ?', [req.body.employee_letter_status, req.body.employee_letter_remark, req.body.employee_letter_id]);
        return res.json({ success: true, message: "Success", body: [req.body.employee_letter_status, req.body.employee_letter_remark, req.body.employee_letter_id] });

    } catch (err) {
        console.log(err);
        return res.json({ success: false, message: 'Something went wrong, try again' });
    }
}
exports.GetMastersEmployee = async (req, res) => {

    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;

    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }
    var { department_id, designation_id, grade_id, location_id } = req.query;
    try {
        const department = await pool.query(`SELECT * FROM companies__departments WHERE department_id = ? AND company_id = ?`, [department_id, company_id]);
        const designation = await pool.query(`SELECT * FROM companies__designations WHERE designation_id = ? AND company_id = ?`, [designation_id, company_id]);
        const grades = await pool.query(`SELECT * FROM companies__grades WHERE grade_id = ? AND company_id = ?`, [grade_id, company_id]);
        const location = await pool.query(`SELECT * FROM companies__locations WHERE location_id = ? AND company_id = ?`, [location_id, company_id]);

        return res.json({ success: true, data: { 'designation': designation[0][0], 'department': department[0][0], 'location': location[0][0], 'grades': grades[0][0] } });

    } catch (err) {
        console.log(err);
        return res.json({ success: false, message: 'Something went wrong, try again' });
    }
}

// exports.TestNotification = async (req, res) => {
//     const deviceToken = 'your-device-token';//req.headers.fbToken

//     const message = {
//         notification: {
//             title: 'Notification Title',
//             body: 'This is the body of the Notification',
//         },
//         token: deviceToken,
//     };

//     admin.messaging().send(message).then((response) => {

//             console.log('Notification sent successfully:', response);
            
//         })
//         .catch((error) => {
//             console.error('Error sending notification:', error);
//         });
// }