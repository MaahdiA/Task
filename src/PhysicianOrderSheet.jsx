// src/PhysicianOrderSheet.jsx
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./PhysicianOrderSheet.css";

export default function PhysicianOrderSheet() {
  return (
    <div className="sheet-container" dir="rtl">
      <div className="sheet">
        {/* Header */}
        <div className="sheet-header">
          <div
            className="header-left unit-value"
            style={{ borderBottom: "none", width: "180px" }}
          >
            <div className="unit">شماره پرونده:</div>
            <div className="unit">71-93-82</div>
          </div>

          <div className="header-center">
            <div className="header-text">
              <div
                className="titel"
                style={{ paddingRight: "8px", paddingTop: "5px" }}
              >
                دانشگاه علوم پزشکی ایران{" "}
              </div>
              <div>بیمارستان شهید هاشمی نژاد</div>
            </div>
            <div className="title-fa">برگ دستورات پزشک</div>
            <div className="title-en">PHYSICIAN'S ORDER SHEET</div>
          </div>

          <div className="header-right">
            <img alt="Logo" className="hospital-logo" />
          </div>
        </div>

        {/* Info table */}
        <table
          className="info-table"
          style={{
            borderCollapse: "collapse",
            borderSpacing: 0,
            borderBottom: "none",
          }}
        >
          <tbody style={{ borderBottom: "none" }}>
            <tr>
              <td style={{ width: "200px" }}>
                نام خانوادگی:
                <br /> امینی
              </td>

              <td style={{ width: "40px" }}>
                نام : <br />
                امین
              </td>

              <td style={{ borderBottom: "none" }}>
                بخش: امید
                <br />
                <br />
              </td>
              <td>
                تاریخ پذیرش:
                <br /> 1404/02/07
              </td>
            </tr>
            <tr>
              <td>
                نام پدر: <br />
                موسی
              </td>

              <td>
                تاریخ تولد:
                <br />
                1370/01/01
              </td>
              <td style={{ borderTop: "none" }}>
                اتاق :10
                <br />
                <br />
                تخت : 8
              </td>
              <td>
                تاریخ پذیرش:
                <br /> 1404/02/07
              </td>
            </tr>
          </tbody>
        </table>

        {/* Orders Table */}
        <table className="orders-table" style={{ borderTop: "none" }}>
          <thead>
            <tr>
              <th>
                تاریخ
                <br />
                Date
              </th>
              <th>
                ساعت
                <br />
                Time
              </th>
              <th>
                دستورات
                <br />
                Orders
              </th>
              <th>
                امضاء پزشک / امضاء پرستار
                <br />
                Signature of Physicians / Nurses
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1404/07/06</td>
              <td>00:00 - 00:00</td>
              <td style={{ width: "400px" }}></td>
              <td className="signatures">
                <div className="signature physician">امضاء پزشک:</div>
                <div className="signature nurse">
                  <div>امضاء پرستار:</div>
                  <img
                    src="https://i.ibb.co/6gnrLMn/signature.png"
                    alt="Nurse Signature"
                    className="nurse-sign-img"
                  />
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        {/* Footer */}
        <div className="footer">
          <div>
            بیمار: امین امینی – کد پرونده: 71-93-82 &nbsp; | &nbsp; طرح
            استانداردسازی و بهینه نمودن مدارک پزشکی کشور 1400/14
          </div>
          <div className="page-number">1 / 1</div>
        </div>
      </div>
    </div>
  );
}
