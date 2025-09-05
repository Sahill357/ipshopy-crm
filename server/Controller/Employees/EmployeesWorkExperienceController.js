const pool = require("../../Config/db_pool");
const { globle} = require('../../Config/globle');
const { paggingQuery } = require("../Helper/QueryHelper");
const { ValidateHeader, ValidateAlphabets ,ValidateDescription} = require("../Helper/ValidationHelper");


exports.CreateEmployeeWorkExperience = async (req, res) => {
    var header = req.headers;
    // var company_id = header.company_id;
    var user_id = header.user_id;
    
    try {

        var fields = {
            // company_id: company_id,
            employee_id: req.body.employee_id,
            company_name: req.body.company_name,
            experience_period: req.body.experience_period,
            employee_work_experience_document_references: req.body.employee_work_experience_document_references,
            employee_work_experience_document: req.body.employee_work_experience_document,
        };

        if (req.body.employee_work_experience_id) {
            // fields.updated_by = user_id;
            // fields.updated_date = globle.current_date;

            var query = `UPDATE employees__work_experience  SET ? WHERE employee_work_experience_id = ?`;
            var cond = [fields, req.body.employee_work_experience_id];
            await pool.query(query, cond);
            var success_msg = "Employee Work Experience has been updated";
            return res.status(200).json({ success: true, message: success_msg, });

        } else {

            fields.created_by = user_id;
            fields.created_date = globle.current_date;
            var query = `INSERT INTO employees__work_experience  SET ?`;
            var cond = [fields];
            var success_msg = "Employee Work Experience has been created";
            await pool.query(query, cond);
            return res.status(200).json({ success: true, message: success_msg, });
        }
    } catch (err) {
        return res.status(200).json({ 'success': false, error: err });
    }
}

exports.DeleteEmployeeWorkExperience = async (req, res) => {

    try {
        if (!req.body.employee_work_experience_id) {
            return res.status(400).json({ 'success': false, message: 'Employee Work Experience is requested !!' });
        }
        if (req.body.employee_work_experience_id) {
            var query = `DELETE FROM employees__work_experience WHERE employee_work_experience_id = ?`;
            await pool.query(query, [req.body.employee_work_experience_id]);
        }
        return res.status(200).json({ 'success': true, message: 'Employee Work Experience has been deleted' });
    } catch (err) {
        return res.status(500).json({ 'success': false, error: err });
    }
};

exports.GetEmployeeWorkExperiences = async (req, res) => {
    // var header = ValidateHeader(req.headers);
    // var company_id = header.company_id;
    // var user_id = header.user_id;
    
    // try {
    var query_count = `SELECT   COUNT(*) AS total_records FROM employees__work_experience `;

    var query = `SELECT * FROM employees__work_experience`;
    var condValues = new Array();
    var condCols = new Array();
    


    if (req.query.from_date && req.query.to_date) {
        condCols.push(`employees__work_experience.created_date BETWEEN ? AND ?`);
        condValues.push(req.query.from_date);
        condValues.push(req.query.to_date);
    }

    if (req.query.keyword) {
        condCols.push(`employees__work_experience.company_name LIKE ?`);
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
exports.GetEmployeeWorkExperienceInfo = async (req, res) => {
    if (!req.query.employee_work_experience_id) {
        return res.json({ success: false, message: `Employee Work Experience ID required` });
    }
    var query = `SELECT * FROM employees__work_experience WHERE employee_work_experience_id = ?`;
    var results = await pool.query(query, [req.query.employee_work_experience_id]);

    return res.status(200).json({ success: true, data: results[0],});
};