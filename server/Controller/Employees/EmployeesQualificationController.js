const pool = require("../../Config/db_pool");
const { globle} = require('../../Config/globle');
const { paggingQuery } = require("../Helper/QueryHelper");
const { ValidateHeader, ValidateAlphabets ,ValidateDescription} = require("../Helper/ValidationHelper");


exports.CreateEmployeeQualification = async (req, res) => {
    var header = req.headers;
    // var company_id = header.company_id;
    var user_id = header.user_id;
    
    try {

        var fields = {
            // company_id: company_id,
            employee_id: req.body.employee_id,
            employee_degree: req.body.employee_degree,
            institute_university: req.body.institute_university,
            percentage_grade: req.body.percentage_grade,
            year_of_passout: req.body.year_of_passout,
            employee_qualification_document: req.body.employee_qualification_document,
        };

        if (req.body.employee_qualification_id) {
            // fields.updated_by = user_id;
            // fields.updated_date = globle.current_date;

            var query = `UPDATE employees__qualification  SET ? WHERE employee_qualification_id = ?`;
            var cond = [fields, req.body.employee_qualification_id];
            await pool.query(query, cond);
            var success_msg = "Employee Qualification has been updated";
            return res.status(200).json({ success: true, message: success_msg, });

        } else {

            fields.created_by = user_id;
            fields.created_date = globle.current_date;
            var query = `INSERT INTO employees__qualification  SET ?`;
            var cond = [fields];
            var success_msg = "Employee Qualification has been created";
            await pool.query(query, cond);
            return res.status(200).json({ success: true, message: success_msg, });
        }
    } catch (err) {
        return res.status(200).json({ 'success': false, error: err });
    }
}

exports.DeleteEmployeeQualification = async (req, res) => {

    try {
        if (!req.body.employee_qualification_id) {
            return res.status(400).json({ 'success': false, message: 'Employee Qualification is requested !!' });
        }
        if (req.body.employee_qualification_id) {
            var query = `DELETE FROM employees__qualification WHERE employee_qualification_id = ?`;
            await pool.query(query, [req.body.employee_qualification_id]);
        }
        return res.status(200).json({ 'success': true, message: 'Employee Qualification has been deleted' });
    } catch (err) {
        return res.status(500).json({ 'success': false, error: err });
    }
};

exports.GetEmployeeQualifications = async (req, res) => {
    // var header = ValidateHeader(req.headers);
    // var company_id = header.company_id;
    // var user_id = header.user_id;
    
    // try {
    var query_count = `SELECT   COUNT(*) AS total_records FROM employees__qualification `;

    var query = `SELECT * FROM employees__qualification`;
    var condValues = new Array();
    var condCols = new Array();
    


    if (req.query.from_date && req.query.to_date) {
        condCols.push(`employees__qualification.created_date BETWEEN ? AND ?`);
        condValues.push(req.query.from_date);
        condValues.push(req.query.to_date);
    }

    if (req.query.keyword) {
        condCols.push(`employees__qualification.employee_degree LIKE ?`);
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
exports.GetEmployeeQualificationInfo = async (req, res) => {
    if (!req.query.employee_qualification_id) {
        return res.json({ success: false, message: `Employee Qualification ID required` });
    }
    var query = `SELECT * FROM employees__qualification WHERE employee_qualification_id = ?`;
    var results = await pool.query(query, [req.query.employee_qualification_id]);

    return res.status(200).json({ success: true, data: results[0],});
};