"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "../app/components/ui/card";
import { Checkbox } from "../app/components/ui/checkbox";
import { Progress } from "../app/components/ui/progress";

export default function IDPTracker() {
  return (
    <div className="p-6 bg-slate-50 min-h-screen space-y-6">
      <header className="flex justify-between items-start">
        <h1 className="text-2xl font-bold text-blue-900">DILG Professional Development Plan</h1>
        
        {/* Top Right: Employee Profile Box from Sketch */}
        <Card className="w-80 shadow-md">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold uppercase">Employee Profile</CardTitle>
          </CardHeader>
          <CardContent className="text-sm space-y-1">
            <p><strong>Name:</strong> MAY THERESA A. MALONGAYON</p>
            <p><strong>Position:</strong> LGOO VI</p>
            <p><strong>Salary Grade:</strong> 22</p>
            <p><strong>Tenure (DILG):</strong> 21 Years</p>
          </CardContent>
        </Card>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Goal Dev Tracker Section */}
        <Card className="md:col-span-3">
          <CardHeader>
            <CardTitle>Goal Development Tracker</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <GoalColumn title="Immediate (3-6 mo)" goals={["Attend LCCAP Training"]} />
            <GoalColumn title="Short Term (7mo-2yr)" goals={["Effective Technical Assistance"]} />
            <GoalColumn title="Long Term (2.1-5yr)" goals={["Mentor/Coach others"]} />
          </CardContent>
        </Card>

        {/* Competency Framework Table (Bottom Section of Sketch) */}
        <Card className="md:col-span-3 overflow-hidden">
          <CardHeader className="bg-blue-900 text-white">
            <CardTitle className="text-lg">DILG Competency Framework</CardTitle>
          </CardHeader>
          <table className="w-full text-sm border-collapse">
            <thead className="bg-slate-100 border-b">
              <tr>
                <th className="p-3 text-left">Target Competency</th>
                <th className="p-3 text-left">Activity Needed</th>
                <th className="p-3 text-left">Support (Doc/Budget)</th>
                <th className="p-3 text-left">Expected Completion</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-slate-50">
                <td className="p-3 font-medium">Customer Focus</td>
                <td className="p-3 text-slate-600">Complaints Management Orientation</td>
                <td className="p-3">Regional Order / N/A</td>
                <td className="p-3">
                  <div className="flex flex-col gap-1">
                    <span>Dec 31, 2026</span>
                    <Progress value={45} className="h-2" />
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </Card>
      </div>
    </div>
  );
}

function GoalColumn({ title, goals }: { title: string, goals: string[] }) {
  return (
    <div className="border p-4 rounded-lg bg-white shadow-sm">
      <h3 className="font-bold border-b pb-2 mb-3 text-blue-800">{title}</h3>
      {goals.map((g, i) => (
        <div key={i} className="flex items-center space-x-2 mb-2">
          <Checkbox id={`goal-${i}`} />
          <label htmlFor={`goal-${i}`} className="text-sm">{g}</label>
        </div>
      ))}
    </div>
  );
}