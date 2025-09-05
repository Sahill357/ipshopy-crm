const pool = require("../../Config/db_pool");
const { globle } = require('../../Config/globle');
const { paggingQuery } = require("../Helper/QueryHelper");
const { ValidateHeader, ValidateAlphabets ,ValidateNumber,ValidateDescription } = require("../Helper/ValidationHelper");


exports.CreateSalaryStatutory = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;

    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }
    try {
        if (!ValidateAlphabets(req.body.company_salary_statutory_title)) {
            return res.status(200).json({ success: false, message: 'Required Valid Statutory Title', });
        }

        if (!ValidateDescription(req.body.company_salary_statutory_description)) {
            return res.status(200).json({ success: false, message: 'Required Valid Statutory Description', });
        }
        if (!ValidateNumber(req.body.company_salary_statutory_employee_contribution)) {
            return res.status(200).json({ success: false, message: 'Required Valid Statutory Employee Contribution', });
        }
        if (!ValidateNumber(req.body.company_salary_statutory_employer_contribution)) {
            return res.status(200).json({ success: false, message: 'Required Valid Statutory Employer Contribution', });
        }
        if (!ValidateNumber(req.body.company_salary_statutory_calculate_upto)) {
            return res.status(200).json({ success: false, message: 'Required Valid Statutory Calculate Upto', });
        }

        var fields = {
            company_id: company_id,
            company_salary_statutory_title: req.body.company_salary_statutory_title,
            company_salary_statutory_description: req.body.company_salary_statutory_description,
            company_salary_statutory_employee_contribution: req.body.company_salary_statutory_employee_contribution,
            company_salary_statutory_employer_contribution: req.body.company_salary_statutory_employer_contribution,
            company_salary_statutory_calculate_upto: req.body.company_salary_statutory_calculate_upto,
            company_salary_statutory_ids:req.body.company_salary_statutory_ids,
        };

        if (req.body.company_salary_statutory_id) {
            fields.updated_by = user_id;
            fields.update_date = globle.current_date;

            var query = `UPDATE companies__salary_statutory  SET ? WHERE company_salary_statutory_id = ?`;
            var cond = [fields, req.body.company_salary_statutory_id];
            await pool.query(query, cond);
            var success_msg = "Salary Statutory has been updated";
            return res.status(200).json({ success: true, message: success_msg, });

        } else {

            fields.created_by = user_id;
            fields.created_date = globle.current_date;
            var query = `INSERT INTO companies__salary_statutory  SET ?`;
            var cond = [fields];
            var success_msg = "Salary Statutory has been created";
            await pool.query(query, cond);
            return res.status(200).json({ success: true, message: success_msg, });
        }
    } catch (err) {
        return res.status(200).json({ 'success': false, error: err });
    }
}

exports.DeleteSalaryStatutory = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;
    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }

    try {
        if (!req.body.company_salary_statutory_id) {
            return res.status(400).json({ 'success': false, message: 'Salary Statutory is requested !!' });
        }
        if (req.body.company_salary_statutory_id) {
            var query = `DELETE FROM companies__salary_statutory WHERE company_salary_statutory_id = ?`;
            await pool.query(query, [req.body.company_salary_statutory_id]);
        }
        return res.status(200).json({ 'success': true, message: 'Salary Statutory has been deleted' });
    } catch (err) {
        return res.status(500).json({ 'success': false, error: err });
    }
};

exports.GetSalaryStatutorys = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;
    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }
    // try {
    var query_count = `SELECT   COUNT(*) AS total_records FROM companies__salary_statutory `;

    var query = `SELECT * FROM companies__salary_statutory`;
    var condValues = new Array();
    var condCols = new Array();

    condCols.push('activated = ?');
    condValues.push('1');
    // if(req.query.published){
    //     condCols.push('published = ?');
    //     condValues.push(masters__courses.req.query.published);
    // }


    if (req.query.from_date && req.query.to_date) {
        condCols.push(`companies__salary_statutory.created_date BETWEEN ? AND ?`);
        condValues.push(req.query.from_date);
        condValues.push(req.query.to_date);
    }

    if (req.query.keyword) {
        condCols.push(`companies__salary_statutory.company_salary_statutory_title LIKE ?`);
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
exports.GetSalaryStatutoryInfo = async (req, res) => {
    if (!req.query.company_salary_statutory_id) {
        return res.json({ success: false, message: `Salary Statutory ID required` });
    }
    var query = `SELECT * FROM companies__salary_statutory WHERE company_salary_statutory_id = ?`;
    var results = await pool.query(query, [req.query.company_salary_statutory_id]);

    return res.status(200).json({ success: true, data: results[0], });
};

exports.GetSalaryStatutoryList = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;

    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }

    var results = await pool.query("SELECT * FROM companies__salary_statutory");
    return res.status(200).json({ success: true, data: results[0], });
};