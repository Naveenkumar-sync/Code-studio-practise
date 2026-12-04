ej.grids.Grid.Inject(ej.grids.Aggregate);

var data = [];
var countries = ['France', 'Germany', 'Brazil', 'USA', 'India', 'Japan'];
for (var i = 1; i <= 50; i++) {
  data.push({
    OrderID: 10000 + i,
    CustomerID: 'CUST' + i,
    EmployeeID: (i % 9) + 1,
    ShipCountry: countries[i % countries.length],
    ShipCity: 'City ' + i,
    ShipAddress: i + ' Main Street',
    ShipName: 'Ship ' + i,
    Freight: Math.round((i * 7.35 % 100) * 100) / 100,
    Verified: i % 2 === 0,
    Total: Math.round(i * 12.5 * 100) / 100
  });
}

var grid = new ej.grids.Grid({
  dataSource: data,
  height: 400,
  width: 700,
  frozenRows: 2,                       // first rows frozen at the top
  gridLines: 'Both',
  columns: [
    { field: 'OrderID', headerText: 'Order ID', width: 120, freeze: 'Left', isPrimaryKey: true },
    { field: 'CustomerID', headerText: 'Customer ID', width: 150 },
    { field: 'EmployeeID', headerText: 'Employee ID', width: 150 },
    { field: 'ShipCountry', headerText: 'Ship Country', width: 160 },
    { field: 'ShipCity', headerText: 'Ship City', width: 160 },
    { field: 'ShipAddress', headerText: 'Ship Address', width: 200 },
    { field: 'ShipName', headerText: 'Ship Name', width: 160 },
    { field: 'Freight', headerText: 'Freight', width: 120, format: 'C2', textAlign: 'Right' },
    { field: 'Verified', headerText: 'Verified', width: 120, type: 'boolean', displayAsCheckBox: true },
    { field: 'Total', headerText: 'Total', width: 130, format: 'C2', textAlign: 'Right', freeze: 'Right' }
  ],
  aggregates: [{
    columns: [
      { type: 'Sum', field: 'Freight', format: 'C2', footerTemplate: 'Sum: ${Sum}' },
      { type: 'Sum', field: 'Total', format: 'C2', footerTemplate: 'Sum: ${Sum}' }
    ]
  }]
});
grid.appendTo('#Grid');
