/**
 * Copyright (c) 2026 CÔNG TY TNHH TOLATECH
 * All rights reserved.
 */
import { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import {
  activityLogs,
  roleLabels,
  roleColors,
  roleIcons,
  type UserRole,
} from '../data/mockData';

export function ActivityLog() {
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');

  const filtered = activityLogs.filter((log) => {
    const matchesSearch =
      log.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.target.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.details.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === 'all' || log.userRole === roleFilter;
    return matchesSearch && matchesRole;
  });

  const roles: UserRole[] = ['admin', 'farm', 'processor', 'distributor', 'retailer', 'inspector'];

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Nhật ký hoạt động</h1>
        <p className="text-gray-500 mt-1">
          Theo dõi tất cả hoạt động trong chuỗi cung ứng
        </p>
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Tìm kiếm theo người dùng, hành động, đối tượng..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button
            variant={roleFilter === 'all' ? 'default' : 'outline'}
            onClick={() => setRoleFilter('all')}
            size="sm"
          >
            Tất cả
          </Button>
          {roles.map((r) => (
            <Button
              key={r}
              variant={roleFilter === r ? 'default' : 'outline'}
              onClick={() => setRoleFilter(r)}
              size="sm"
              className="gap-1"
            >
              <span>{roleIcons[r]}</span>
              {roleLabels[r]}
            </Button>
          ))}
        </div>
      </div>

      {/* Activity List */}
      <Card>
        <CardContent className="p-0">
          <div className="divide-y divide-gray-100">
            {filtered.map((log) => (
              <div key={log.id} className="p-5 hover:bg-gray-50 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0 text-lg">
                    {roleIcons[log.userRole]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-medium text-gray-900">{log.userName}</span>
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${roleColors[log.userRole]}`}
                      >
                        {roleLabels[log.userRole]}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 mt-1">
                      <span className="font-medium">{log.action}</span>
                      <span className="text-gray-500"> — </span>
                      <span className="text-gray-600">{log.target}</span>
                    </p>
                    <p className="text-sm text-gray-500 mt-1">{log.details}</p>
                    <p className="text-xs text-gray-400 mt-2">{log.timestamp}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="p-12 text-center">
              <Filter className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <h3 className="font-medium text-gray-900 mb-1">Không có kết quả</h3>
              <p className="text-sm text-gray-500">Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
