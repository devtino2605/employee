import {
  Button,
  Modal,
  Pagination,
  Table,
  Form,
  Input,
  DatePicker,
  Select,
  message,
} from "antd";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  addEmployee,
  updateEmployee,
  deleteEmployee,
  getAllEmployees,
  type EmployeeFormData,
} from "../api/employee";
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import dayjs from "dayjs";

import type { Employee } from "../type";
// Remove this line, not needed

const EmployeePage = () => {
  const [form] = Form.useForm();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [messageApi, contextHolder] = message.useMessage();

  const [showModalVisible, setShowModalVisible] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(
    null
  );

  const [params] = useSearchParams();
  const page = params.get("page");
  const size = params.get("size");
  const initialPage = page ? parseInt(page) : 1;
  const initialSize = size ? parseInt(size) : 10;

  const { data: employees, isLoading } = useQuery({
    queryKey: ["employees", initialPage, initialSize],
    queryFn: () => getAllEmployees(initialPage, initialSize),
  });

  const createMutationEmployee = useMutation({
    mutationFn: (employee: EmployeeFormData) => addEmployee(employee),
    onSuccess: () => {
      messageApi.open({
        type: "success",
        content: "Employee added successfully",
      });
      queryClient.invalidateQueries({ queryKey: ["employees"] });
      setTimeout(() => {
        setShowModalVisible(false);
        form.resetFields();
      }, 1000);
    },
    onError: () => {
      messageApi.open({
        type: "error",
        content: "Failed to add employee",
      });
    },
  });

  const updateMutationEmployee = useMutation({
    mutationFn: ({
      id,
      employee,
    }: {
      id: number;
      employee: EmployeeFormData;
    }) => updateEmployee(id, employee),
    onSuccess: (employee) => {
      messageApi.open({
        type: "success",
        content: "Employee updated successfully",
      });
      queryClient.setQueryData(["employees", employee.id], employee);
      queryClient.invalidateQueries({ queryKey: ["employees"] });
      setTimeout(() => {
        setShowModalVisible(false);
        form.resetFields();
        setIsEditMode(false);
        setSelectedEmployee(null);
      }, 1000);
    },
    onError: () => {
      messageApi.open({
        type: "error",
        content: "Failed to update employee",
      });
    },
  });

  const deleteMutationEmployee = useMutation({
    mutationFn: (id: number) => deleteEmployee(id),
    onSuccess: () => {
      messageApi.open({
        type: "success",
        content: "Employee deleted successfully",
      });
      queryClient.invalidateQueries({ queryKey: ["employees"] });
    },
    onError: () => {
      messageApi.open({
        type: "error",
        content: "Failed to delete employee",
      });
    },
  });

  const handleShowModal = (employee?: Employee) => {
    if (employee) {
      setSelectedEmployee(employee);
      setIsEditMode(true);
      form.setFieldsValue({
        fullname: employee.fullname,
        email: employee.email,
        dateOfBirth: employee.dateOfBirth
          ? dayjs(employee.dateOfBirth)
          : undefined,
        gender: employee.gender,
        phoneNumber: employee.phoneNumber,
        active: employee.active,
      });
    } else {
      setIsEditMode(false);
      setSelectedEmployee(null);
      form.resetFields();
    }
    setShowModalVisible(true);
  };

  const handleDelete = (id: number) => {
    deleteMutationEmployee.mutate(id);
  };

  const handleOk = () => {
    form.validateFields().then((values: EmployeeFormData) => {
      if (isEditMode && selectedEmployee) {
        updateMutationEmployee.mutate({
          id: selectedEmployee.id,
          employee: values,
        });
      } else {
        createMutationEmployee.mutate(values);
      }
    });
  };

  const handleCancel = () => {
    setShowModalVisible(false);
  };

  const columns = [
    {
      title: "Full Name",
      dataIndex: "fullname",
      key: "fullname",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Date of Birth",
      dataIndex: "dateOfBirth",
      key: "dateOfBirth",
    },
    {
      title: "Gender",
      dataIndex: "gender",
      key: "gender",
    },
    {
      title: "Phone Number",
      dataIndex: "phoneNumber",
      key: "phoneNumber",
    },
    {
      title: "Active",
      dataIndex: "active",
      key: "active",
      render: (active: boolean) => (active ? "Active" : "Inactive"),
    },
    {
      title: "Action",
      key: "action",
      render: (_: any, record: Employee) => (
        <>
          <Button
            type="link"
            onClick={() => handleShowModal(record)}
            style={{ marginRight: 8 }}
          >
            Edit
          </Button>
          <Button type="link" danger onClick={() => handleDelete(record.id)}>
            Delete
          </Button>
        </>
      ),
    },
  ];

  return (
    <div>
      <Button type="primary" onClick={() => handleShowModal()}>
        Add Employee
      </Button>

      <Table
        dataSource={employees?.content || []}
        columns={columns}
        loading={isLoading}
        pagination={false}
        rowKey="id"
      />

      <div>
        <Pagination
          current={initialPage}
          pageSize={initialSize}
          total={employees?.meta.totalElements || 0}
          onChange={(page, size) => {
            navigate(`/?page=${page}&size=${size}`);
          }}
        />
      </div>
      {showModalVisible && (
        <Modal
          title={isEditMode ? "Edit Employee" : "Add Employee"}
          closable={{ "aria-label": "Custom Close Button" }}
          open={showModalVisible}
          onOk={handleOk}
          onCancel={handleCancel}
        >
          <Form form={form} layout="vertical">
            <Form.Item
              label="Full Name"
              name="fullname"
              rules={[{ required: true, message: "Please input full name!" }]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              label="Email"
              name="email"
              rules={[
                {
                  required: true,
                  type: "email",
                  message: "Please input valid email!",
                },
              ]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              label="Date of Birth"
              name="dateOfBirth"
              rules={[
                { required: true, message: "Please select date of birth!" },
              ]}
            >
              <DatePicker style={{ width: "100%" }} />
            </Form.Item>
            <Form.Item
              label="Gender"
              name="gender"
              rules={[{ required: true, message: "Please select gender!" }]}
            >
              <Select>
                <Select.Option value="MALE">Male</Select.Option>
                <Select.Option value="FEMALE">Female</Select.Option>
              </Select>
            </Form.Item>
            <Form.Item
              label="Phone Number"
              name="phoneNumber"
              rules={[
                { required: true, message: "Please input phone number!" },
              ]}
            >
              <Input />
            </Form.Item>
            {/* <Form.Item label="Active" name="active" valuePropName="checked">
              <Switch />
            </Form.Item>
            <Form.Item label="ID" name="id">
              <Input hidden />
            </Form.Item>
            <Form.Item label="Created At" name="createdAt">
              <Input hidden />
            </Form.Item>
            <Form.Item label="Updated At" name="updatedAt">
              <Input hidden />
            </Form.Item>
            <Form.Item label="hashedPassword" name="hashedPassword">
              <Input hidden />
            </Form.Item> */}
          </Form>
        </Modal>
      )}
    </div>
  );
};

export default EmployeePage;
