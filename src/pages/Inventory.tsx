import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Package, TrendingDown, AlertTriangle, CheckCircle2, Plus } from "lucide-react";
import { Link } from "react-router-dom";

const Inventory = () => {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <nav className="container mx-auto flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <Package className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">Inventory Management</span>
          </div>
          <Button variant="outline" asChild>
            <Link to="/dashboard">Back to Dashboard</Link>
          </Button>
        </nav>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="items" className="space-y-6">
          <TabsList>
            <TabsTrigger value="items">Inventory Items</TabsTrigger>
            <TabsTrigger value="assets">Fixed Assets</TabsTrigger>
            <TabsTrigger value="procurement">Procurement</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          <TabsContent value="items" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-4">
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Items</p>
                    <p className="text-2xl font-bold">248</p>
                  </div>
                  <Package className="h-8 w-8 text-primary" />
                </div>
              </Card>
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">In Stock</p>
                    <p className="text-2xl font-bold text-success">198</p>
                  </div>
                  <CheckCircle2 className="h-8 w-8 text-success" />
                </div>
              </Card>
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Low Stock</p>
                    <p className="text-2xl font-bold text-warning">32</p>
                  </div>
                  <TrendingDown className="h-8 w-8 text-warning" />
                </div>
              </Card>
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Out of Stock</p>
                    <p className="text-2xl font-bold text-destructive">18</p>
                  </div>
                  <AlertTriangle className="h-8 w-8 text-destructive" />
                </div>
              </Card>
            </div>

            <Card className="p-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-bold">Store Inventory</h2>
                <div className="flex gap-2">
                  <Input placeholder="Search items..." className="w-64" />
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Add Item
                  </Button>
                </div>
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Item Code</TableHead>
                    <TableHead>Item Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Quantity</TableHead>
                    <TableHead>Unit</TableHead>
                    <TableHead>Unit Price</TableHead>
                    <TableHead>Total Value</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>ITM001</TableCell>
                    <TableCell className="font-medium">Exercise Books (60 leaves)</TableCell>
                    <TableCell>Stationery</TableCell>
                    <TableCell className="font-bold">450</TableCell>
                    <TableCell>Pieces</TableCell>
                    <TableCell>₦250</TableCell>
                    <TableCell>₦112,500</TableCell>
                    <TableCell>
                      <Badge className="bg-success">In Stock</Badge>
                    </TableCell>
                    <TableCell>
                      <Button size="sm" variant="outline">Edit</Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>ITM002</TableCell>
                    <TableCell className="font-medium">Whiteboard Markers</TableCell>
                    <TableCell>Teaching Aids</TableCell>
                    <TableCell className="font-bold text-warning">15</TableCell>
                    <TableCell>Packs</TableCell>
                    <TableCell>₦800</TableCell>
                    <TableCell>₦12,000</TableCell>
                    <TableCell>
                      <Badge className="bg-warning">Low Stock</Badge>
                    </TableCell>
                    <TableCell>
                      <Button size="sm" variant="outline">Reorder</Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>ITM003</TableCell>
                    <TableCell className="font-medium">Science Lab Chemicals</TableCell>
                    <TableCell>Lab Supplies</TableCell>
                    <TableCell className="font-bold text-destructive">0</TableCell>
                    <TableCell>Sets</TableCell>
                    <TableCell>₦15,000</TableCell>
                    <TableCell>₦0</TableCell>
                    <TableCell>
                      <Badge variant="destructive">Out of Stock</Badge>
                    </TableCell>
                    <TableCell>
                      <Button size="sm" variant="destructive">Order Now</Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>ITM004</TableCell>
                    <TableCell className="font-medium">Textbooks - Mathematics JSS1</TableCell>
                    <TableCell>Textbooks</TableCell>
                    <TableCell className="font-bold">85</TableCell>
                    <TableCell>Units</TableCell>
                    <TableCell>₦2,500</TableCell>
                    <TableCell>₦212,500</TableCell>
                    <TableCell>
                      <Badge className="bg-success">In Stock</Badge>
                    </TableCell>
                    <TableCell>
                      <Button size="sm" variant="outline">Edit</Button>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </Card>

            <Card className="p-6">
              <h3 className="mb-4 font-bold">Stock Categories Overview</h3>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {[
                  { category: "Stationery", items: 85, value: "₦450,000" },
                  { category: "Textbooks", items: 42, value: "₦680,000" },
                  { category: "Lab Supplies", items: 38, value: "₦320,000" },
                  { category: "Sports Equipment", items: 28, value: "₦180,000" },
                ].map((cat, i) => (
                  <Card key={i} className="p-4">
                    <h4 className="font-bold">{cat.category}</h4>
                    <div className="mt-2 space-y-1">
                      <p className="text-sm text-muted-foreground">{cat.items} items</p>
                      <p className="text-xl font-bold">{cat.value}</p>
                    </div>
                  </Card>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="assets" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-4">
              <Card className="p-4">
                <div>
                  <p className="text-sm text-muted-foreground">Total Assets</p>
                  <p className="text-2xl font-bold">156</p>
                </div>
              </Card>
              <Card className="p-4">
                <div>
                  <p className="text-sm text-muted-foreground">Total Value</p>
                  <p className="text-2xl font-bold">₦28.5M</p>
                </div>
              </Card>
              <Card className="p-4">
                <div>
                  <p className="text-sm text-muted-foreground">Operational</p>
                  <p className="text-2xl font-bold text-success">142</p>
                </div>
              </Card>
              <Card className="p-4">
                <div>
                  <p className="text-sm text-muted-foreground">Under Maintenance</p>
                  <p className="text-2xl font-bold text-warning">14</p>
                </div>
              </Card>
            </div>

            <Card className="p-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-bold">Fixed Assets Register</h2>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Register Asset
                </Button>
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Asset ID</TableHead>
                    <TableHead>Asset Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Purchase Date</TableHead>
                    <TableHead>Value</TableHead>
                    <TableHead>Condition</TableHead>
                    <TableHead>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>AST001</TableCell>
                    <TableCell className="font-medium">Desktop Computer</TableCell>
                    <TableCell>ICT Equipment</TableCell>
                    <TableCell>Computer Lab</TableCell>
                    <TableCell>2022-03-15</TableCell>
                    <TableCell>₦185,000</TableCell>
                    <TableCell>
                      <Badge className="bg-success">Excellent</Badge>
                    </TableCell>
                    <TableCell>
                      <Button size="sm" variant="outline">View</Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>AST002</TableCell>
                    <TableCell className="font-medium">School Bus</TableCell>
                    <TableCell>Transportation</TableCell>
                    <TableCell>Parking Lot</TableCell>
                    <TableCell>2020-08-10</TableCell>
                    <TableCell>₦3,500,000</TableCell>
                    <TableCell>
                      <Badge className="bg-success">Good</Badge>
                    </TableCell>
                    <TableCell>
                      <Button size="sm" variant="outline">View</Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>AST003</TableCell>
                    <TableCell className="font-medium">Projector</TableCell>
                    <TableCell>Teaching Equipment</TableCell>
                    <TableCell>Auditorium</TableCell>
                    <TableCell>2021-11-20</TableCell>
                    <TableCell>₦120,000</TableCell>
                    <TableCell>
                      <Badge className="bg-warning">Under Repair</Badge>
                    </TableCell>
                    <TableCell>
                      <Button size="sm" variant="outline">View</Button>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </Card>
          </TabsContent>

          <TabsContent value="procurement" className="space-y-4">
            <Card className="p-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-bold">Purchase Requests</h2>
                <Button>Create Request</Button>
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Request ID</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Requested By</TableHead>
                    <TableHead>Items</TableHead>
                    <TableHead>Estimated Cost</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>PR001</TableCell>
                    <TableCell>2024-01-15</TableCell>
                    <TableCell>Science Dept</TableCell>
                    <TableCell>Lab Chemicals, Glassware</TableCell>
                    <TableCell>₦85,000</TableCell>
                    <TableCell>
                      <Badge variant="destructive">High</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className="bg-warning">Pending Approval</Badge>
                    </TableCell>
                    <TableCell>
                      <Button size="sm">Review</Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>PR002</TableCell>
                    <TableCell>2024-01-14</TableCell>
                    <TableCell>Admin Office</TableCell>
                    <TableCell>Stationery Bundle</TableCell>
                    <TableCell>₦45,000</TableCell>
                    <TableCell>
                      <Badge variant="outline">Medium</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className="bg-success">Approved</Badge>
                    </TableCell>
                    <TableCell>
                      <Button size="sm" variant="outline">View</Button>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </Card>

            <Card className="p-6">
              <h3 className="mb-4 font-bold">Create Purchase Request</h3>
              <div className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <Label>Department</Label>
                    <Input placeholder="Select department" />
                  </div>
                  <div>
                    <Label>Priority Level</Label>
                    <Input placeholder="High/Medium/Low" />
                  </div>
                </div>
                <div>
                  <Label>Item Description</Label>
                  <Input placeholder="Describe items needed" />
                </div>
                <div className="grid gap-4 md:grid-cols-3">
                  <div>
                    <Label>Quantity</Label>
                    <Input type="number" placeholder="0" />
                  </div>
                  <div>
                    <Label>Unit Price</Label>
                    <Input type="number" placeholder="₦0.00" />
                  </div>
                  <div>
                    <Label>Total</Label>
                    <Input value="₦0.00" disabled />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button>Submit Request</Button>
                  <Button variant="outline">Add More Items</Button>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="reports" className="space-y-4">
            <Card className="p-6">
              <h2 className="mb-4 text-xl font-bold">Inventory Reports</h2>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {[
                  { title: "Stock Valuation Report", description: "Total value of all inventory items" },
                  { title: "Movement Report", description: "Track stock in/out movements" },
                  { title: "Reorder Report", description: "Items requiring restocking" },
                  { title: "Asset Depreciation", description: "Fixed asset value depreciation" },
                  { title: "Usage Analysis", description: "Consumption patterns by department" },
                  { title: "Supplier Performance", description: "Supplier delivery and quality metrics" },
                ].map((report, i) => (
                  <Card key={i} className="p-4">
                    <h3 className="font-bold">{report.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{report.description}</p>
                    <Button size="sm" variant="outline" className="mt-3 w-full">
                      Generate Report
                    </Button>
                  </Card>
                ))}
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Inventory;
