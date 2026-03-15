/**
 * Copyright (c) 2026 CÔNG TY TNHH TOLATECH
 * All rights reserved.
 */
import { useState } from "react";
import { Plus, Play, Pause, CheckCircle, Clock, User, Edit, Trash2, X } from "lucide-react";

interface WorkflowStep {
  id: string;
  name: string;
  assignee: string;
  duration: number;
  status: "pending" | "in-progress" | "completed";
  order: number;
}

interface Workflow {
  id: string;
  name: string;
  crop: string;
  area: string;
  startDate: string;
  endDate: string;
  status: "draft" | "active" | "paused" | "completed";
  steps: WorkflowStep[];
  currentStep: number;
  progress: number;
}

const mockWorkflows: Workflow[] = [
  {
    id: "1",
    name: "Quy trình canh tác cà chua vụ Xuân",
    crop: "Cà chua",
    area: "Lô A1 - 1.2 ha",
    startDate: "2026-03-10",
    endDate: "2026-06-25",
    status: "active",
    currentStep: 2,
    progress: 40,
    steps: [
      { id: "s1", name: "Làm đất và bón phân nền", assignee: "Nguyễn Văn A", duration: 3, status: "completed", order: 1 },
      { id: "s2", name: "Xuống giống", assignee: "Trần Thị B", duration: 2, status: "completed", order: 2 },
      { id: "s3", name: "Chăm sóc và tưới tiêu", assignee: "Nguyễn Văn A", duration: 30, status: "in-progress", order: 3 },
      { id: "s4", name: "Bón phân theo định kỳ", assignee: "Lê Văn C", duration: 15, status: "pending", order: 4 },
      { id: "s5", name: "Phòng trừ sâu bệnh", assignee: "Trần Thị B", duration: 20, status: "pending", order: 5 },
      { id: "s6", name: "Thu hoạch", assignee: "Toàn bộ nhân viên", duration: 7, status: "pending", order: 6 },
    ],
  },
  {
    id: "2",
    name: "Quy trình canh tác dưa leo",
    crop: "Dưa leo",
    area: "Lô B3 - 0.8 ha",
    startDate: "2026-02-15",
    endDate: "2026-05-10",
    status: "active",
    currentStep: 4,
    progress: 70,
    steps: [
      { id: "s1", name: "Chuẩn bị đất", assignee: "Nguyễn Văn A", duration: 2, status: "completed", order: 1 },
      { id: "s2", name: "Gieo hạt", assignee: "Trần Thị B", duration: 1, status: "completed", order: 2 },
      { id: "s3", name: "Chăm sóc cây con", assignee: "Lê Văn C", duration: 20, status: "completed", order: 3 },
      { id: "s4", name: "Bón phân và tưới nước", assignee: "Nguyễn Văn A", duration: 25, status: "in-progress", order: 4 },
      { id: "s5", name: "Thu hoạch lần 1", assignee: "Toàn bộ nhân viên", duration: 5, status: "pending", order: 5 },
    ],
  },
  {
    id: "3",
    name: "Quy trình ớt chuông",
    crop: "Ớt chuông",
    area: "Lô C2 - 1.5 ha",
    startDate: "2026-04-01",
    endDate: "2026-08-15",
    status: "draft",
    currentStep: 0,
    progress: 0,
    steps: [
      { id: "s1", name: "Làm đất", assignee: "Chưa phân công", duration: 3, status: "pending", order: 1 },
      { id: "s2", name: "Trồng cây", assignee: "Chưa phân công", duration: 2, status: "pending", order: 2 },
      { id: "s3", name: "Chăm sóc", assignee: "Chưa phân công", duration: 40, status: "pending", order: 3 },
      { id: "s4", name: "Thu hoạch", assignee: "Chưa phân công", duration: 10, status: "pending", order: 4 },
    ],
  },
];

export default function WorkflowManagement() {
  const [workflows, setWorkflows] = useState<Workflow[]>(mockWorkflows);
  const [selectedWorkflow, setSelectedWorkflow] = useState<Workflow | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);

  const handleStartWorkflow = (id: string) => {
    setWorkflows(workflows.map(w => 
      w.id === id ? { ...w, status: "active" as const } : w
    ));
  };

  const handlePauseWorkflow = (id: string) => {
    setWorkflows(workflows.map(w => 
      w.id === id ? { ...w, status: "paused" as const } : w
    ));
  };

  const handleCompleteStep = (workflowId: string, stepId: string) => {
    setWorkflows(workflows.map(w => {
      if (w.id === workflowId) {
        const updatedSteps = w.steps.map(s =>
          s.id === stepId ? { ...s, status: "completed" as const } : s
        );
        const completedSteps = updatedSteps.filter(s => s.status === "completed").length;
        const progress = Math.round((completedSteps / updatedSteps.length) * 100);
        
        return {
          ...w,
          steps: updatedSteps,
          progress,
          currentStep: completedSteps,
        };
      }
      return w;
    }));
  };

  const handleViewDetail = (workflow: Workflow) => {
    setSelectedWorkflow(workflow);
    setShowDetailModal(true);
  };

  const getStatusColor = (status: Workflow["status"]) => {
    switch (status) {
      case "draft": return "bg-gray-100 text-gray-800";
      case "active": return "bg-green-100 text-green-800";
      case "paused": return "bg-yellow-100 text-yellow-800";
      case "completed": return "bg-blue-100 text-blue-800";
    }
  };

  const getStatusText = (status: Workflow["status"]) => {
    switch (status) {
      case "draft": return "Nháp";
      case "active": return "Đang chạy";
      case "paused": return "Tạm dừng";
      case "completed": return "Hoàn thành";
    }
  };

  const getStepStatusIcon = (status: WorkflowStep["status"]) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case "in-progress":
        return <Play className="h-5 w-5 text-blue-600" />;
      case "pending":
        return <Clock className="h-5 w-5 text-gray-400" />;
    }
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Quản lý luồng làm việc</h1>
            <p className="text-gray-600">Theo dõi và quản lý quy trình canh tác</p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <Plus className="h-5 w-5" />
            Tạo luồng mới
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {workflows.map((workflow) => (
          <div key={workflow.id} className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{workflow.name}</h3>
                    <span className={`inline-flex px-2 py-1 text-xs rounded-full ${getStatusColor(workflow.status)}`}>
                      {getStatusText(workflow.status)}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span>🌱 {workflow.crop}</span>
                    <span>📍 {workflow.area}</span>
                    <span>📅 {new Date(workflow.startDate).toLocaleDateString("vi-VN")} - {new Date(workflow.endDate).toLocaleDateString("vi-VN")}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {workflow.status === "draft" && (
                    <button
                      onClick={() => handleStartWorkflow(workflow.id)}
                      className="flex items-center gap-1 px-3 py-1.5 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700"
                    >
                      <Play className="h-4 w-4" />
                      Bắt đầu
                    </button>
                  )}
                  {workflow.status === "active" && (
                    <button
                      onClick={() => handlePauseWorkflow(workflow.id)}
                      className="flex items-center gap-1 px-3 py-1.5 text-sm bg-yellow-600 text-white rounded-lg hover:bg-yellow-700"
                    >
                      <Pause className="h-4 w-4" />
                      Tạm dừng
                    </button>
                  )}
                  {workflow.status === "paused" && (
                    <button
                      onClick={() => handleStartWorkflow(workflow.id)}
                      className="flex items-center gap-1 px-3 py-1.5 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700"
                    >
                      <Play className="h-4 w-4" />
                      Tiếp tục
                    </button>
                  )}
                  <button
                    onClick={() => handleViewDetail(workflow)}
                    className="px-3 py-1.5 text-sm border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  >
                    Chi tiết
                  </button>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Tiến độ</span>
                  <span className="text-sm font-semibold text-gray-900">{workflow.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-green-600 h-2 rounded-full transition-all"
                    style={{ width: `${workflow.progress}%` }}
                  ></div>
                </div>
              </div>

              {/* Steps Timeline */}
              <div className="space-y-3">
                {workflow.steps.map((step, index) => (
                  <div key={step.id} className="flex items-center gap-4">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100">
                      {getStepStatusIcon(step.status)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className={`font-medium ${step.status === "completed" ? "text-gray-500 line-through" : "text-gray-900"}`}>
                          {step.name}
                        </span>
                        {step.status === "in-progress" && (
                          <span className="px-2 py-0.5 text-xs bg-blue-100 text-blue-800 rounded">
                            Đang thực hiện
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <User className="h-3 w-3" />
                          {step.assignee}
                        </span>
                        <span>{step.duration} ngày</span>
                      </div>
                    </div>
                    {step.status === "in-progress" && (
                      <button
                        onClick={() => handleCompleteStep(workflow.id, step.id)}
                        className="px-3 py-1 text-xs bg-green-600 text-white rounded hover:bg-green-700"
                      >
                        Hoàn thành
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Detail Modal */}
      {showDetailModal && selectedWorkflow && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">Chi tiết luồng làm việc</h2>
                <button onClick={() => setShowDetailModal(false)} className="text-gray-400 hover:text-gray-600">
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>
            
            <div className="p-6">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">{selectedWorkflow.name}</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Cây trồng:</span>
                    <span className="ml-2 font-medium">{selectedWorkflow.crop}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Khu vực:</span>
                    <span className="ml-2 font-medium">{selectedWorkflow.area}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Ngày bắt đầu:</span>
                    <span className="ml-2 font-medium">{new Date(selectedWorkflow.startDate).toLocaleDateString("vi-VN")}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Ngày kết thúc:</span>
                    <span className="ml-2 font-medium">{new Date(selectedWorkflow.endDate).toLocaleDateString("vi-VN")}</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-4">Các bước thực hiện</h4>
                <div className="space-y-4">
                  {selectedWorkflow.steps.map((step, index) => (
                    <div key={step.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start gap-3">
                        <div className="mt-1">{getStepStatusIcon(step.status)}</div>
                        <div className="flex-1">
                          <h5 className="font-medium text-gray-900 mb-1">
                            Bước {index + 1}: {step.name}
                          </h5>
                          <div className="space-y-1 text-sm text-gray-600">
                            <p>👤 Người thực hiện: {step.assignee}</p>
                            <p>⏱️ Thời gian dự kiến: {step.duration} ngày</p>
                            <p>📊 Trạng thái: {
                              step.status === "completed" ? "Đã hoàn thành" :
                              step.status === "in-progress" ? "Đang thực hiện" : "Chưa bắt đầu"
                            }</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
