const express = require('express');
const mysql = require('mysql2/promise');
const pool = require("../../Config/db_pool");
const {ValidateAmount, ValidateNumber, ValidateName, ValidateDate} = require("../../Controller/Helper/ValidationHelper");
exports.Trans = async(req, amount, voucher_type, type) => {
    // Note: if type == 'd' then first transaction  will be debit side then credit side, 
    // if type == 'c' then second transaction will be credit side then debit side
    
    if(!ValidateNumber(req.query.ledger_id)){
        return {success: false, message: 'Required Valid Ledger ID'};
    }
    if(!ValidateNumber(req.query.opp_ledger_id)){
        return {success: false, message: 'Required Valid Opp Ledger ID'};
    }
    if(!ValidateAmount(amount)){
        return {success: false, message: 'Required Valid Amount'};
    }
    if(!ValidateName(voucher_type)){
        return {success: false, message: 'Required Valid Voucher Type'};
    }
    if(!ValidateName(type)){
        return {success: false, message: 'Required Valid Transcation Type either c or d'};
    }

    if(!ValidateDate(req.query.entry_date)){
        return {success: false, message: 'Required Valid Date e.g YYYY-MM-DD'};
    }
    if(!ValidateNumber(req.query.entry_by)){
        return {success: false, message: 'Required Valid Entry By'};
    }
    
    try{
        var query_voucher = "INSERT accounts__vouchers SET ?";
        var cond_voucher = {
            ledger_id: req.query.ledger_id, 
            opp_ledger_id: req.query.opp_ledger_id, 
            vehicle_id: req.query.vehicle_id?req.query.vehicle_id: 0, 
            trip_id: req.query.trip_id? req.query.trip_id: 0, 
            voucher_type: voucher_type, 
            amount: amount, 
            entry_by: req.query.entry_by, 
            entry_date: req.query.entry_date
        };
       
        var query_trans = "INSERT accounts__transactions SET ?";
        const v_result = await pool.query( query_voucher,  cond_voucher);
        voucher_id = v_result[0].insertId;

        var cond_trans = {
            ledger_id: req.query.opp_ledger_id, 
            opp_ledger_id: req.query.ledger_id, 
            vehicle_id: req.query.vehicle_id, 
            bill_id: req.query.bill_id? req.query.bill_id: 0, 
            trip_id: req.query.trip_id? req.query.trip_id: 0, 
            debit: type == "c"? amount: 0, 
            credit: type == "d"? amount: 0, 
            voucher_type: voucher_type, 
            voucher_id: voucher_id, 
            transaction_status: 0,
            remark: req.query.remark? req.query.remark: ''
        };
        await pool.query( query_trans , cond_trans);
        var cond_trans = {
            ledger_id: req.query.ledger_id, 
            opp_ledger_id: req.query.opp_ledger_id, 
            vehicle_id: req.query.vehicle_id? req.query.vehicle_id: 0, 
            bill_id: req.query.bill_id? req.query.bill_id: 0, 
            trip_id: req.query.trip_id? req.query.trip_id: 0, 
            debit: type == "c"? 0: amount, 
            credit: type == "d"?0: amount, 
            voucher_type: voucher_type, 
            voucher_id: voucher_id, 
            transaction_status: 0,
            remark: req.query.remark? req.query.remark: ''
        };
        await pool.query( query_trans , cond_trans);
        return {success: true, message: 'Transection has been completed', voucher_id : voucher_id};
    }catch(error){
        return { success: false, error: error };
    }
}