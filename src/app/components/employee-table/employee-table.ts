import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../../services/employee-service';
import { CommonModule } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import { ChartOptions,ChartDataset } from 'chart.js';

@Component({
  selector: 'app-employee-table',
  imports: [CommonModule,BaseChartDirective],
  templateUrl: './employee-table.html',
  styleUrl: './employee-table.css'
})
export class EmployeeTable implements OnInit {
public employees:FinalEmployee[]=[];

constructor(private service:EmployeeService){};

public pieChartDatasets: ChartDataset<'pie', number[]>[] = []
public pieChartLabels: string[] = [];

ngOnInit(): void {
  this.service.getEmployees().subscribe(result => {
    const grouped:{[key:string]:Employee[]}=result.reduce((acc,curr)=>{
      if(!acc[curr.EmployeeName]){
        acc[curr.EmployeeName]=[];
      }
      acc[curr.EmployeeName].push(curr);
      return acc;
    },{} as {[key:string]:Employee[]})
    this.employees=Object.entries(grouped).map(([name,records])=>({
      Name:name=="null" || name=="undefined" ? "Unknown employee" : name,
      TotalHours:this.calculateHours(records)
    })).sort((a,b)=>a.TotalHours-b.TotalHours);
   const labels=this.employees.map(e=>e.Name);
   const data=this.employees.map(e=>e.TotalHours);
   this.pieChartLabels=labels;
   this.pieChartDatasets=[{data:data}]
  });
}

public pieChartOptions: ChartOptions<'pie'> = {
    responsive: false,
  };

public calculateHours(result:Employee[]):number{
let total=0;
  for(var r of result){
  const end=new Date(r.EndTimeUtc);
  const start=new Date(r.StarTimeUtc);
  const diff=(end.getTime()-start.getTime())/(1000*60*60)
  total+=diff;
}
return Math.round(total);
}
    public pieChartLegend = true;
  // public pieChartPlugins = [];

}
