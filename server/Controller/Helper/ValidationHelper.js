const express = require('express');
const mysql = require('mysql2/promise');
const pool = require("../../Config/db_pool");

exports.ValidateAmount = (val) => {
    var pattern = /^\d+(\.\d{2})?$/;
    return pattern.test(val);
}

exports.ValidateHeader = (header) => {
    if (header.company_id && header.user_id) {
        return { status: true, company_id: header.company_id, user_id: header.user_id };
    } else {
        return { status: false, message: 'Invalid Header' };
    }
}
exports.ValidateEmployeeRefCode = (val) => {
    var pattern = /^[a-zA-Z0-9_-]+$/;
    return pattern.test(val);
}

exports.ValidateAlphabets = (val) => {
    var pattern = /^[a-zA-Z\s]+$/;
    return pattern.test(val);
}
exports.ValidateDescription = (val) => {
    var pattern = /^[a-zA-Z0-9\s.,!?@#$%^&*()_+-=:;"'<>/]+$/;
    return pattern.test(val);
}

exports.ValidateEmail = (val) => {
    var pattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return pattern.test(val);
}
exports.ValidatePassword = (val) => {
    // allowed characters: alphabets. numbers, $%!#@ and limit min 8 
    var pattern = /^(?=.*[a-zA-Z])(?=.*[0-9])(?=.*[$%!#@])[a-zA-Z0-9$%!#@]{8,}$/;
    return pattern.test(val);
}

exports.ValidateMobileNumber = (val) => {
    var pattern = /^[7-9]\d{9}$/;
    return pattern.test(val);
}
exports.ValidateNumber = (val) => {
    var pattern = /^[1-9]\d*$/;
    return pattern.test(val);
}

exports.ValidateDate = (val) => {
    const pattern = /^\d{4}-\d{2}-\d{2}$/;
    return pattern.test(val);
}

