const pool = require("../../Config/db_pool");
const { globle } = require('../../Config/globle');
const { paggingQuery } = require("../Helper/QueryHelper");
const { ValidateHeader, ValidateAlphabets } = require("../Helper/ValidationHelper");


exports.CreateVerificationAgency = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;

    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }
    try {
        if (!ValidateAlphabets(req.body.verification_agency_name)) {
            return res.status(200).json({ success: false, message: 'Required Valid Agency Name', });
        }
        // if (!ValidateAlphabets(req.body.login_id)) {
        //     return res.status(200).json({ success: false, message: 'Required Valid Login Id', });
        // }
        // if (!ValidateAlphabets(req.body.login_password)) {
        //     return res.status(200).json({ success: false, message: 'Required Valid Login Password', });
        // }

        var fields = {
            company_id: company_id,
            verification_agency_name: req.body.verification_agency_name,
            login_id: req.body.login_id,
            login_password: req.body.login_password,
            verification_status: req.body.verification_status,
            verification_remark: req.body.verification_remark,
            verification_date: req.body.verification_date,
        };

        if (req.body.verification_agency_id) {
            fields.updated_by = user_id;
            fields.updated_date = globle.current_date;
            var query = `UPDATE companies__verification_agencies  SET ? WHERE verification_agency_id = ?`;
            var cond = [fields, req.body.verification_agency_id];
            await pool.query(query, cond);
            var success_msg = "Agency has been updated";
            return res.status(200).json({ success: true, message: success_msg, });
        } else {

            fields.created_by = user_id;
            fields.created_date = globle.current_date;
            var query = `INSERT INTO companies__verification_agencies  SET ?`;
            var cond = [fields];
            var success_msg = "Agency has been created";
            await pool.query(query, cond);
            return res.status(200).json({ success: true, message: success_msg, });
        }
    } catch (err) {
        return res.status(200).json({ 'success': false, error: err });
    }
}

exports.DeleteVerificationAgency = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;
    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }

    try {
        if (!req.body.verification_agency_id) {
            return res.status(400).json({ 'success': false, message: 'Agency ID is requested !!' });
        }
        if (req.body.verification_agency_id) {
            var query = `DELETE FROM companies__verification_agencies WHERE verification_agency_id = ?`;
            await pool.query(query, [req.body.verification_agency_id]);
        }
        return res.status(200).json({ 'success': true, message: 'Agency has been deleted' });
    } catch (err) {
        return res.status(500).json({ 'success': false, error: err });
    }
};

exports.GetVerificationAgencies = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;
    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }
    // try {
    var query_count = `SELECT   COUNT(*) AS total_records FROM companies__verification_agencies `;

    var query = `SELECT * FROM companies__verification_agencies`;
    var condValues = new Array();
    var condCols = new Array();

    // condCols.push('activated = ?');
    // condValues.push('1');
    // if(req.query.published){
    //     condCols.push('published = ?');
    //     condValues.push(masters__courses.req.query.published);
    // }


    if (req.query.from_date && req.query.to_date) {
        condCols.push(`companies__verification_agencies.created_date BETWEEN ? AND ?`);
        condValues.push(req.query.from_date);
        condValues.push(req.query.to_date);
    }

    if (req.query.keyword) {
        condCols.push(`companies__verification_agencies.verification_agency_name LIKE ?`);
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
exports.GetVerificationAgencyInfo = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;
    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }

    if (!req.query.verification_agency_id) {
        return res.json({ success: false, message: `Agency ID required` });
    }
    var query = `SELECT * FROM companies__verification_agencies WHERE verification_agency_id = ?`;
    var results = await pool.query(query, [req.query.verification_agency_id]);

    return res.status(200).json({ success: true, data: results[0], });
};

exports.GetVerificationAgencyList = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;
    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }
    var query = `SELECT * FROM companies__verification_agencies`;
    var results = await pool.query(query,);

    return res.status(200).json({ success: true, data: results[0], });
}

exports.AssignAgency = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;

    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }
    try {
        for (var i = 0; i < req.body.employee_id.length; i++) {
            await pool.query('UPDATE employees SET verification_agency_id = ?, agency_verification_status = ? WHERE employee_id = ?', [req.body.verification_agency_id, 1, req.body.employee_id[i]]);
            await pool.query('INSERT INTO employees__verification  (employee_id, verification_agency_id, company_id, employee_verification_status ,created_by,created_date) VALUES (?,?,?,?,?,?)', [req.body.employee_id[i], req.body.verification_agency_id, company_id, 1, user_id, globle.current_date]);
        }
        return res.json({ success: true, message: "Agency has been Assign !!" });
    } catch (err) {
        console.log(err);
        return res.json({ success: false, message: 'Something went wrong, try again' });
    }
}

exports.UpdateVerificationByCompany = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;
    
    if (!header.status) {
        return res.status(400).json({ success: false, message: header.message });
    }
    
    try {
        console.log(`req.body`, req.body);
        var query = `UPDATE employees SET agency_verification_status = ? WHERE verification_agency_id = ? AND employee_id = ?`;
        var results = await pool.query(query, [req.body.agency_verification_status, req.body.verification_agency_id, req.body.employee_id]);

        console.log(`results`, results);
        
        return res.status(200).json({ success: true, message: "Verification status updated successfully." });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ success: false, message: "Something went wrong, try again" });
    }
}