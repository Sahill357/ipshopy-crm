const pool = require("../../Config/db_pool");
const { globle} = require('../../Config/globle');
const { paggingQuery } = require("../Helper/QueryHelper");
const { ValidateHeader, ValidateAlphabets } = require("../Helper/ValidationHelper");


exports.CreateGrade = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;

    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }
    try {
        if (!ValidateAlphabets(req.body.grade_title)) {
            return res.status(200).json({ success: false, message: 'Required Valid Grade Title', });
        }

        var fields = {
            company_id: company_id,
            grade_title: req.body.grade_title,
        };
        
        if (req.body.grade_id) {
            fields.updated_by = user_id;
            fields.updated_date = globle.current_date;

            var query = `UPDATE companies__grades  SET ? WHERE grade_id = ?`;
            var cond = [fields, req.body.grade_id];
            await pool.query(query, cond);
            var success_msg = "Grade has been updated";
            return res.status(200).json({ success: true, message: success_msg, });

        } else {

            fields.created_by = user_id;
            fields.created_date = globle.current_date;
            var query = `INSERT INTO companies__grades  SET ?`;
            var cond = [fields];
            var success_msg = "Grade has been created";
            await pool.query(query, cond);
            return res.status(200).json({ success: true, message: success_msg, });
        }
    } catch (err) {
        return res.status(200).json({ 'success': false, error: err });
    }
}

exports.DeleteGrade = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;
    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }

    try {
        if (!req.body.grade_id) {
            return res.status(400).json({ 'success': false, message: 'Grade is requested !!' });
        }
        if (req.body.grade_id) {
            var query = `DELETE FROM companies__grades WHERE grade_id = ?`;
            await pool.query(query, [req.body.grade_id]);
        }
        return res.status(200).json({ 'success': true, message: 'Grade has been deleted' });
    } catch (err) {
        return res.status(500).json({ 'success': false, error: err });
    }
};

exports.GetGrades = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;
    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }

    var query_count = `SELECT   COUNT(*) AS total_records FROM companies__grades `;
    var query = `SELECT * FROM companies__grades`;
    var condValues = new Array();
    var condCols = new Array();
    condCols.push('activated = ?');
    condValues.push('1');
  
    if (req.query.from_date && req.query.to_date) {
        condCols.push(`companies__grades.created_date BETWEEN ? AND ?`);
        condValues.push(req.query.from_date);
        condValues.push(req.query.to_date);
    }

    if (req.query.keyword) {
        condCols.push(`companies__grades.grade_title LIKE ?`);
        condValues.push(`%${req.query.keyword}%`);
    }
    
    if (condCols.length > 0) {
        query += " WHERE " + condCols.join(' AND ');
        query_count += " WHERE " + condCols.join(' AND ');
    }
      query += " LIMIT ?, ?";
      var response = await paggingQuery(query_count, query, condValues, req.query.limit, req.query.page);
    return res.status(200).json(response);
   };

exports.GetGradeInfo = async (req, res) => {
    if (!req.query.grade_id) {
        return res.json({ success: false, message: `Grade ID required` });
    }
    var query = `SELECT * FROM companies__grades WHERE grade_id = ?`;
    var results = await pool.query(query, [req.query.grade_id]);

    return res.status(200).json({ success: true, data: results[0], });
};



 