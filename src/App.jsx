import React, { useState, useEffect, useMemo } from 'react';
import { Search, ChevronDown, RefreshCcw, LayoutDashboard, Layers, FileText, Briefcase, ChevronRight ,Copy} from 'lucide-react';

// Mock data generator
const generateMockData = () => {
  const regions = ['North', 'South', 'East', 'West'];
  const genders = ['Male', 'Female', 'Other'];
  const categories = ['Clothing', 'Electronics', 'Footwear', 'Accessories', 'Home'];
  const tags = ['Premium', 'Discount', 'New Arrival', 'Bestseller', 'Limited'];
  const payments = ['Credit Card', 'Debit Card', 'Cash', 'UPI', 'Net Banking'];
  const statuses = ['Delivered', 'Pending', 'Cancelled', 'Processing'];
  
  const names = ['Neha Yadav', 'Harsh Agrawal', 'Priya Sharma', 'Rahul Verma', 'Anjali Singh', 
                 'Vikas Kumar', 'Sneha Patel', 'Amit Gupta', 'Pooja Reddy', 'Rohan Mehta'];
  
  return Array.from({ length: 250 }, (_, i) => ({
    transactionId: `${1234567 + i}`,
    date: new Date(2023, 8, Math.floor(Math.random() * 30) + 1).toISOString().split('T')[0],
    customerId: `CUST${(12016 + i)}`,
    customerName: names[Math.floor(Math.random() * names.length)],
    phoneNumber: `+91 ${Math.floor(Math.random() * 9000000000) + 1000000000}`,
    gender: genders[Math.floor(Math.random() * genders.length)],
    age: Math.floor(Math.random() * 50) + 18,
    customerRegion: regions[Math.floor(Math.random() * regions.length)],
    productCategory: categories[Math.floor(Math.random() * categories.length)],
    productId: `PROD${(Math.floor(Math.random() * 900) + 100).toString().padStart(4, '0')}`,
    tags: tags[Math.floor(Math.random() * tags.length)],
    quantity: Math.floor(Math.random() * 10) + 1,
    pricePerUnit: Math.floor(Math.random() * 2000) + 500,
    discountPercentage: Math.floor(Math.random() * 50),
    totalAmount: Math.floor(Math.random() * 5000) + 500,
    finalAmount: Math.floor(Math.random() * 4500) + 300,
    paymentMethod: payments[Math.floor(Math.random() * payments.length)],
    orderStatus: statuses[Math.floor(Math.random() * statuses.length)],
    employeeName: names[Math.floor(Math.random() * names.length)]
  }));
};

// Sidebar Component
const Sidebar = () => {
  const [servicesOpen, setServicesOpen] = useState(true);
  const [invoicesOpen, setInvoicesOpen] = useState(true);

  return (
    <div className="fixed left-0 top-0 h-screen w-64 bg-white border-r border-gray-200 overflow-y-auto">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">V</span>
          </div>
          <div className="flex-1">
            <h2 className="font-semibold text-gray-900">Vault</h2>
            <p className="text-xs text-gray-500">Anurag Yadav</p>
          </div>
          <ChevronDown className="w-4 h-4 text-gray-400" />
        </div>
      </div>

      <nav className="p-4 space-y-1">
        <a href="#" className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
          <LayoutDashboard className="w-4 h-4" />
          <span className="text-sm">Dashboard</span>
        </a>

        <a href="#" className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
          <Layers className="w-4 h-4" />
          <span className="text-sm">Nexus</span>
        </a>

        <a href="#" className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
          <FileText className="w-4 h-4" />
          <span className="text-sm">Intake</span>
        </a>

        <div>
          <button
            onClick={() => setServicesOpen(!servicesOpen)}
            className="w-full flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Briefcase className="w-4 h-4" />
            <span className="text-sm flex-1 text-left">Services</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${servicesOpen ? 'rotate-0' : '-rotate-90'}`} />
          </button>
          {servicesOpen && (
            <div className="ml-7 mt-1 space-y-1">
              <a href="#" className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">
                <span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span>
                Pre-active
              </a>
              <a href="#" className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">
                <span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span>
                Active
              </a>
              <a href="#" className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">
                <span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span>
                Blocked
              </a>
              <a href="#" className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">
                <span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span>
                Closed
              </a>
            </div>
          )}
        </div>

        <div>
          <button
            onClick={() => setInvoicesOpen(!invoicesOpen)}
            className="w-full flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <FileText className="w-4 h-4" />
            <span className="text-sm flex-1 text-left">Invoices</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${invoicesOpen ? 'rotate-0' : '-rotate-90'}`} />
          </button>
          {invoicesOpen && (
            <div className="ml-7 mt-1 space-y-1">
              <a href="#" className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">
                <span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span>
                Proforma Invoices
              </a>
              <a href="#" className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">
                <span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span>
                Final Invoices
              </a>
            </div>
          )}
        </div>
      </nav>
    </div>
  );
};

// Dropdown Component
const FilterDropdown = ({ label, options, value, onChange, multiple = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  const handleSelect = (option) => {
    if (multiple) {
      const newValue = value.includes(option)
        ? value.filter(v => v !== option)
        : [...value, option];
      onChange(newValue);
    } else {
      onChange(option);
      setIsOpen(false);
    }
  };

  const displayText = multiple
    ? value.length > 0 ? `${label} (${value.length})` : label
    : value || label;

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-2 py-2 bg-gray-100 rounded-md hover:bg-gray-50 transition-colors text-sm"
      >
        <span className="text-gray-700">{displayText}</span>
        <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      
      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-10" 
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-20 min-w-[200px] max-h-[300px] overflow-y-auto">
            {options.map((option, idx) => (
              <label
                key={idx}
                className="flex items-center px-4 py-2 hover:bg-gray-50 cursor-pointer text-sm"
              >
                <input
                  type={multiple ? "checkbox" : "radio"}
                  checked={multiple ? value.includes(option) : value === option}
                  onChange={() => handleSelect(option)}
                  className="mr-3"
                />
                <span className="text-gray-700">{option}</span>
              </label>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

// Age Range Dropdown
const AgeRangeDropdown = ({ value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [tempMin, setTempMin] = useState(value.min || '');
  const [tempMax, setTempMax] = useState(value.max || '');

  const applyRange = () => {
    onChange({ min: tempMin, max: tempMax });
    setIsOpen(false);
  };

  const displayText = value.min || value.max 
    ? `Age: ${value.min || '0'}-${value.max || '100'}`
    : 'Age Range';

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-2 py-2 bg-gray-100 rounded-md hover:bg-gray-50 transition-colors text-sm"
      >
        <span className="text-gray-700">{displayText}</span>
        <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      
      {isOpen && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
          <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-20 p-4 min-w-[250px]">
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-gray-600 mb-1">Min Age</label>
                <input
                  type="number"
                  value={tempMin}
                  onChange={(e) => setTempMin(e.target.value)}
                  placeholder="18"
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">Max Age</label>
                <input
                  type="number"
                  value={tempMax}
                  onChange={(e) => setTempMax(e.target.value)}
                  placeholder="80"
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                />
              </div>
              <button
                onClick={applyRange}
                className="w-full px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
              >
                Apply
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

// Date Range Dropdown
const DateRangeDropdown = ({ value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [tempStart, setTempStart] = useState(value.start || '');
  const [tempEnd, setTempEnd] = useState(value.end || '');

  const applyRange = () => {
    onChange({ start: tempStart, end: tempEnd });
    setIsOpen(false);
  };

  const displayText = value.start || value.end 
    ? 'Date Range ✓'
    : 'Date';

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-2 py-2 bg-gray-100 rounded-md hover:bg-gray-50 transition-colors text-sm"
      >
        <span className="text-gray-700">{displayText}</span>
        <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      
      {isOpen && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
          <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-20 p-4 min-w-[250px]">
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-gray-600 mb-1">Start Date</label>
                <input
                  type="date"
                  value={tempStart}
                  onChange={(e) => setTempStart(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">End Date</label>
                <input
                  type="date"
                  value={tempEnd}
                  onChange={(e) => setTempEnd(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                />
              </div>
              <button
                onClick={applyRange}
                className="w-full px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
              >
                Apply
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

const SalesManagementSystem = () => {
  const [data] = useState(generateMockData());
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState('date-desc');
  
  const [filters, setFilters] = useState({
    region: [],
    gender: [],
    ageRange: { min: '', max: '' },
    category: [],
    tags: [],
    paymentMethod: [],
    dateRange: { start: '', end: '' }
  });

  const itemsPerPage = 10;

  const filterOptions = {
    region: ['North', 'South', 'East', 'West'],
    gender: ['Male', 'Female', 'Other'],
    category: ['Clothing', 'Electronics', 'Footwear', 'Accessories', 'Home'],
    tags: ['Premium', 'Discount', 'New Arrival', 'Bestseller', 'Limited'],
    paymentMethod: ['Credit Card', 'Debit Card', 'Cash', 'UPI', 'Net Banking']
  };

  const resetFilters = () => {
    setFilters({
      region: [],
      gender: [],
      ageRange: { min: '', max: '' },
      category: [],
      tags: [],
      paymentMethod: [],
      dateRange: { start: '', end: '' }
    });
    setSearchTerm('');
    setSortBy('date-desc');
    setCurrentPage(1);
  };

  const filteredAndSortedData = useMemo(() => {
    let result = [...data];

    if (searchTerm) {
      const search = searchTerm.toLowerCase();
      result = result.filter(item =>
        item.customerName.toLowerCase().includes(search) ||
        item.phoneNumber.includes(search)
      );
    }

    if (filters.region.length > 0) {
      result = result.filter(item => filters.region.includes(item.customerRegion));
    }
    if (filters.gender.length > 0) {
      result = result.filter(item => filters.gender.includes(item.gender));
    }
    if (filters.category.length > 0) {
      result = result.filter(item => filters.category.includes(item.productCategory));
    }
    if (filters.tags.length > 0) {
      result = result.filter(item => filters.tags.includes(item.tags));
    }
    if (filters.paymentMethod.length > 0) {
      result = result.filter(item => filters.paymentMethod.includes(item.paymentMethod));
    }

    if (filters.ageRange.min) {
      result = result.filter(item => item.age >= parseInt(filters.ageRange.min));
    }
    if (filters.ageRange.max) {
      result = result.filter(item => item.age <= parseInt(filters.ageRange.max));
    }

    if (filters.dateRange.start) {
      result = result.filter(item => item.date >= filters.dateRange.start);
    }
    if (filters.dateRange.end) {
      result = result.filter(item => item.date <= filters.dateRange.end);
    }

    switch (sortBy) {
      case 'date-desc':
        result.sort((a, b) => new Date(b.date) - new Date(a.date));
        break;
      case 'date-asc':
        result.sort((a, b) => new Date(a.date) - new Date(b.date));
        break;
      case 'quantity-desc':
        result.sort((a, b) => b.quantity - a.quantity);
        break;
      case 'quantity-asc':
        result.sort((a, b) => a.quantity - b.quantity);
        break;
      case 'name-asc':
        result.sort((a, b) => a.customerName.localeCompare(b.customerName));
        break;
      case 'name-desc':
        result.sort((a, b) => b.customerName.localeCompare(a.customerName));
        break;
      default:
        break;
    }

    return result;
  }, [data, searchTerm, filters, sortBy]);

  const totalPages = Math.ceil(filteredAndSortedData.length / itemsPerPage);
  const paginatedData = filteredAndSortedData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const totalStats = useMemo(() => {
    const totalUnits = filteredAndSortedData.reduce((sum, item) => sum + item.quantity, 0);
    const totalAmount = filteredAndSortedData.reduce((sum, item) => sum + item.totalAmount, 0);
    const totalDiscount = filteredAndSortedData.reduce((sum, item) => sum + (item.totalAmount - item.finalAmount), 0);
    const discountPercentage = totalAmount > 0 ? ((totalDiscount / totalAmount) * 100).toFixed(0) : 0;
    return { totalUnits, totalAmount, totalDiscount, discountPercentage };
  }, [filteredAndSortedData]);

  return (
    <div className="min-h-screen bg-white">
      <Sidebar />
      <div className="ml-64">
        <div className="max-w-[1600px] mx-auto p-6">
          <div className="mb-6 flex items-center justify-between">
  <h1 className="text-2xl font-bold text-gray-900">
    Sales Management System
  </h1>

  <div className="relative w-80">
    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
    <input
      type="text"
      placeholder="Name, Phone no."
      value={searchTerm}
      onChange={(e) => {
        setSearchTerm(e.target.value);
        setCurrentPage(1);
      }}
      className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 w-full text-sm"
    />
  </div>
</div>


          <div className="bg-white rounded-lg shadow-sm">
            <div className="p-4 ">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 flex-wrap">
                  <button 
                    onClick={resetFilters}
                    className="p-2 hover:bg-gray-100 rounded-md transition-colors bg-gray-100"
                    title="Reset all filters"
                  >
                    <RefreshCcw className="w-3 h-3 text-gray-600" />
                  </button>

                  <FilterDropdown
                    label="Customer Region"
                    options={filterOptions.region}
                    value={filters.region}
                    onChange={(val) => {
                      setFilters(prev => ({ ...prev, region: val }));
                      setCurrentPage(1);
                    }}
                    multiple
                  />

                  <FilterDropdown
                    label="Gender"
                    options={filterOptions.gender}
                    value={filters.gender}
                    onChange={(val) => {
                      setFilters(prev => ({ ...prev, gender: val }));
                      setCurrentPage(1);
                    }}
                    multiple
                  />

                  <AgeRangeDropdown
                    value={filters.ageRange}
                    onChange={(val) => {
                      setFilters(prev => ({ ...prev, ageRange: val }));
                      setCurrentPage(1);
                    }}
                  />

                  <FilterDropdown
                    label="Product Category"
                    options={filterOptions.category}
                    value={filters.category}
                    onChange={(val) => {
                      setFilters(prev => ({ ...prev, category: val }));
                      setCurrentPage(1);
                    }}
                    multiple
                  />

                  <FilterDropdown
                    label="Tags"
                    options={filterOptions.tags}
                    value={filters.tags}
                    onChange={(val) => {
                      setFilters(prev => ({ ...prev, tags: val }));
                      setCurrentPage(1);
                    }}
                    multiple
                  />

                  <FilterDropdown
                    label="Payment Method"
                    options={filterOptions.paymentMethod}
                    value={filters.paymentMethod}
                    onChange={(val) => {
                      setFilters(prev => ({ ...prev, paymentMethod: val }));
                      setCurrentPage(1);
                    }}
                    multiple
                  />

                  <DateRangeDropdown
                    value={filters.dateRange}
                    onChange={(val) => {
                      setFilters(prev => ({ ...prev, dateRange: val }));
                      setCurrentPage(1);
                    }}
                  />
                </div>

                <div className="flex items-center gap-2">
                  

                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-2 py-2  rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 text-sn bg-gray-100"
                  >
                    <option value="date-desc">Sort by: Date (Newest First)</option>
                    <option value="date-asc">Sort by: Date (Oldest First)</option>
                    <option value="quantity-desc">Sort by: Quantity (High to Low)</option>
                    <option value="quantity-asc">Sort by: Quantity (Low to High)</option>
                    <option value="name-asc">Sort by: Customer Name (A-Z)</option>
                    <option value="name-desc">Sort by: Customer Name (Z-A)</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="p-4 border-b border-gray-200 ">
              <div className="flex gap-3">
                {/* Card 1 – Total units sold */}
                <div className="bg-white border border-gray-200 rounded-lg px-4 py-3">
                  <div className="flex items-center justify-between mb-1 gap-2">
                    <span className="text-sm text-gray-600">Total units sold</span>
                    <span className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center text-[10px] text-gray-500">
                      i
                    </span>
                  </div>
                  <div className="text-l font-bold text-gray-900">
                    {totalStats.totalUnits}
                  </div>
                </div>

                {/* Card 2 – Total Amount */}
                <div className="bg-white border border-gray-200 rounded-lg px-4 py-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-600">Total Amount</span>
                    <span className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center text-[10px] text-gray-500">
                      i
                    </span>
                  </div>
                  <div className="text-l font-bold text-gray-900">
                    ₹{totalStats.totalAmount.toLocaleString('en-IN')} ({filteredAndSortedData.length} SRs)
                  </div>
                </div>

              {/* Card 3 – Total Discount */}
              <div className="bg-white border border-gray-200 rounded-lg px-4 py-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-600">Total Discount</span>
                  <span className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center text-[10px] text-gray-500">
                    i
                  </span>
                </div>
                <div className="text-l font-bold text-gray-900">
                  ₹{totalStats.totalDiscount.toLocaleString('en-IN')} ({totalStats.discountPercentage} SRs)
                </div>
              </div>
            </div>
          </div>


            <div className="overflow-x-auto">
              <table className="w-full table-auto">
                <thead className="bg-gray-50 ">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Transaction ID</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Date</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Customer ID</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Customer name</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Phone Number</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Gender</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Age</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Product Category</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Product Id</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Quantity</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Total Amount</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Employee Name</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Customer Region</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {paginatedData.length > 0 ? (
                    paginatedData.map((item, idx) => (
                      <tr key={idx} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-3 text-sm text-gray-900">{item.transactionId}</td>
                        <td className="px-4 py-3 text-sm text-gray-600">{item.date}</td>
                        <td className="px-4 py-3 text-sm text-gray-600">{item.customerId}</td>
                        <td className="px-4 py-3 text-sm font-medium text-gray-900">{item.customerName}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">
                        <div className="flex items-center gap-2 group">
                          <span className="group-hover:underline cursor-pointer">
                            {item.phoneNumber}
                          </span>

                          {/* Copy icon - hidden until hover */}
                          <button
                            onClick={() => navigator.clipboard.writeText(item.phoneNumber)}
                            className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-400 hover:text-gray-600"
                            title="Copy"
                          >
                            <Copy className="w-4 h-4 cursor-pointer" />
                          </button>
                        </div>
                      </td>
                        <td className="px-4 py-3 text-sm text-gray-600">{item.gender}</td>
                        <td className="px-4 py-3 text-sm text-gray-600">{item.age}</td>
                        <td className="px-4 py-3 text-sm text-gray-600">{item.productCategory}</td>
                        <td className="px-4 py-3 text-sm text-gray-600">{item.productId}</td>
                        <td className="px-4 py-3 text-sm font-medium text-gray-900">{item.quantity}</td>
                        <td className="px-4 py-3 text-sm font-medium text-gray-900">₹{item.totalAmount.toLocaleString('en-IN')}</td>
                        <td className="px-4 py-3 text-sm text-gray-600">{item.employeeName}</td>
                        <td className="px-4 py-3 text-sm text-gray-600">{item.customerRegion}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="9" className="px-4 py-12 text-center text-gray-500">
                        <div className="text-lg mb-2">No results found</div>
                        <div className="text-sm">Try adjusting your search or filters</div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {totalPages > 1 && (
              <div className="px-4 py-3 border-t border-gray-200 flex items-center justify-center">
                <div className="flex gap-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(pageNum => (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`w-8 h-8 rounded-md flex items-center justify-center text-sm transition-colors ${
                        currentPage === pageNum
                          ? 'bg-gray-900 text-white font-medium'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      {pageNum}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesManagementSystem;