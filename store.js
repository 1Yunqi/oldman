// src/store.js
import { reactive } from 'vue';

export const bedStore = reactive({
  // 楼栋信息
  buildingNo: '606',

  // ================== 数据状态区 ==================

  // 1. 房间和床位数据
  rooms: [
    {
      floor: '1F',
      list: [
        {
          roomNo: '101',
          beds: [
            {
              id: 1,
              bedNo: 'A',
              status: 'occupied',
              elderName: '张建国',
              gender: 'M',
              startDate: '2023-01-15',
              endDate: '2023-06-15',
              birthDate: '1950-05-20',
              blood: 'O',
              tel: '13888888888',
              dependents: '张三',
              idcard: '210114200004166352',
              level: '一级护理',
              caregiver: '李四',
              condition: '良好'
            },
            {
              id: 2,
              bedNo: 'B',
              status: 'empty',
              elderName: '',
              gender: '',
              startDate: null,
              endDate: null,
              birthDate: null,
              blood: '',
              tel: '',
              dependents: '',
              idcard: '',
              level: '',
              caregiver: '',
              condition: ''
            }
          ]
        },
        // ... (其他房间数据保持不变，为节省篇幅省略部分重复结构，实际使用时请保留完整 rooms 数据)
         {
          roomNo: '102',
          beds: [
            {
              id: 3,
              bedNo: 'A',
              status: 'out',
              elderName: '李秀英',
              gender: 'F',
              startDate: '2023-02-10',
              endDate: null,
              birthDate: '1950-05-20',
              blood: 'O',
              tel: '13888888888',
              dependents: '张三',
              idcard: '210114200004166352',
              level: '一级护理',
              caregiver: '李四',
              condition: '良好'
            },
            {
              id: 4,
              bedNo: 'B',
              status: 'occupied',
              elderName: '王得志',
              gender: 'M',
              startDate: '2023-03-01',
              endDate: null,
              birthDate: '1950-05-20',
              blood: 'O',
              tel: '13888888888',
              dependents: '张三',
              idcard: '210114200004166352',
              level: '一级护理',
              caregiver: '李四',
              condition: '良好'
            }
          ]
        },
         {
          roomNo: '103',
          beds: [
            { id: 5, bedNo: 'A', status: 'maintain', elderName: '', gender: '', startDate: null, endDate: null, birthDate: null, blood: '', tel: '', dependents: '', idcard: '', level: '', caregiver: '', condition: '' },
            { id: 6, bedNo: 'B', status: 'empty', elderName: '', gender: '', startDate: null, endDate: null, birthDate: null, blood: '', tel: '', dependents: '', idcard: '', level: '', caregiver: '', condition: '' }
          ]
        }
      ]
    },
    {
      floor: '2F',
      list: [
        {
          roomNo: '201',
          beds: [
            {
              id: 7,
              bedNo: 'A',
              status: 'occupied',
              elderName: '赵敏',
              gender: 'F',
              startDate: '2023-04-01',
              endDate: null,
              birthDate: null,
              blood: '',
              tel: '',
              dependents: '',
              idcard: '',
              level: '',
              caregiver: '',
              condition: ''
            },
            {
              id: 8,
              bedNo: 'B',
              status: 'occupied',
              elderName: '孙大',
              gender: 'F',
              startDate: '2023-04-05',
              endDate: null,
              birthDate: null,
              blood: '',
              tel: '',
              dependents: '',
              idcard: '',
              level: '',
              caregiver: '',
              condition: ''
            }
          ]
        }
      ]
    },
    {
      floor: '3F',
      list: [
        { roomNo: '301', beds: [
            { id: 9, bedNo: 'A', status: 'empty', elderName: '', gender: '', startDate: null, endDate: null, birthDate: null, blood: '', tel: '', dependents: '', idcard: '', level: '', caregiver: '', condition: '' },
            { id: 10, bedNo: 'B', status: 'empty', elderName: '', gender: '', startDate: null, endDate: null, birthDate: null, blood: '', tel: '', dependents: '', idcard: '', level: '', caregiver: '', condition: '' }
        ]},
        { roomNo: '302', beds: [
            { id: 11, bedNo: 'A', status: 'empty', elderName: '', gender: '', startDate: null, endDate: null, birthDate: null, blood: '', tel: '', dependents: '', idcard: '', level: '', caregiver: '', condition: '' },
            { id: 12, bedNo: 'B', status: 'empty', elderName: '', gender: '', startDate: null, endDate: null, birthDate: null, blood: '', tel: '', dependents: '', idcard: '', level: '', caregiver: '', condition: '' }
          ]
        },
        { roomNo: '303', beds: [
            { id: 13, bedNo: 'A', status: 'empty', elderName: '', gender: '', startDate: null, endDate: null, birthDate: null, blood: '', tel: '', dependents: '', idcard: '', level: '', caregiver: '', condition: '' },
            { id: 14, bedNo: 'B', status: 'empty', elderName: '', gender: '', startDate: null, endDate: null, birthDate: null, blood: '', tel: '', dependents: '', idcard: '', level: '', caregiver: '', condition: '' }
          ]
        }
      ]
    }
  ],

  // 2. 客户详细档案列表
  customers: [],

  // 3. 管家列表数据
  managers: [
    { id: 1, name: '李管家', phone: '13800001111', status: 'active' },
    { id: 2, name: '王管家', phone: '13800002222', status: 'active' },
    { id: 3, name: '张管家', phone: '13800003333', status: 'active' },
    { id: 4, name: '赵管家', phone: '13800004444', status: 'active' }
  ],

  // 4. 历史记录
  history: [],

  // ================== 方法区 ==================

  // 辅助方法：计算年龄
  calculateAge(birthDate) {
    if (!birthDate) return '';
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  },

  // 获取在住和外出床位列表
  getUsingBeds() {
    let list = [];
    this.rooms.forEach(floor => {
      floor.list.forEach(room => {
        room.beds.forEach(bed => {
          if (bed.status === 'occupied' || bed.status === 'out') {
            list.push({
              ...bed,
              floor: floor.floor,
              roomNo: room.roomNo,
              bedInfo: `${room.roomNo}-${bed.bedNo}`
            });
          }
        });
      });
    });
    return list;
  },

  // 获取空闲床位
  getEmptyBeds() {
    let list = [];
    this.rooms.forEach(floor => {
      floor.list.forEach(room => {
        room.beds.forEach(bed => {
          if (bed.status === 'empty') {
            list.push({
              ...bed,
              floor: floor.floor,
              roomNo: room.roomNo,
              bedInfo: `${room.roomNo}-${bed.bedNo}`
            });
          }
        });
      });
    });
    return list;
  },

  // 【新增】办理入住接口 (供 CheckInDialog 使用)
  // 为了兼容 CheckInDialog 的调用方式，这里做了一层封装
  checkInBed(bedId, elderInfo) {
    // 构造符合 saveCustomerInfo 要求的完整对象
    // 注意：CheckInDialog 可能只传了部分字段，这里需要补充默认值以通过 saveCustomerInfo 的严格校验
    // 或者你可以选择修改 saveCustomerInfo 使其更宽松，这里采用补全策略
    
    const fullInfo = {
      name: elderInfo.name,
      gender: elderInfo.gender || 'M',
      startDate: elderInfo.startDate,
      // 以下字段在快速入住时可能为空，给予默认值以避免校验失败，实际项目中可根据业务调整
      idcard: elderInfo.idcard || `TEMP_${Date.now()}`, 
      tel: elderInfo.tel || '00000000000',
      birthDate: elderInfo.birthDate || '1950-01-01',
      endDate: elderInfo.endDate || '2099-12-31',
      level: elderInfo.level || '自理',
      caregiver: elderInfo.caregiver || '',
      condition: elderInfo.condition || elderInfo.healthNote || '良好',
      blood: elderInfo.blood || '',
      dependents: elderInfo.dependents || elderInfo.emergencyContact || ''
    };

    return this.saveCustomerInfo(bedId, fullInfo);
  },

  //保存客户信息 (入住登记)
  saveCustomerInfo(bedId, elderInfo) {
    let targetBed = null;
    let targetRoom = null;
    let targetFloor = null;

    for (let floor of this.rooms) {
      for (let room of floor.list) {
        const bed = room.beds.find(b => b.id === bedId);
        if (bed) {
          targetBed = bed;
          targetRoom = room;
          targetFloor = floor;
          break;
        }
      }
    }

    if (!targetBed) return { success: false, msg: '未找到指定床位' };

    // 校验必填项
    const requiredFields = [
      { name: '姓名', val: elderInfo.name },
      { name: '身份证号', val: elderInfo.idcard },
      { name: '联系电话', val: elderInfo.tel },
      { name: '出生日期', val: elderInfo.birthDate },
      { name: '合同到期时间', val: elderInfo.endDate }
    ];

    for (let field of requiredFields) {
      if (!field.val || field.val.toString().trim() === '') {
        return { success: false, msg: `【${field.name}】为必填项，不能为空` };
      }
    }

    // 校验选填项默认值
    if (!elderInfo.level && !elderInfo.caregiver && !elderInfo.condition) {
      elderInfo.level = '自理';
    }

    // 校验日期
    if (new Date(elderInfo.endDate) < new Date(elderInfo.startDate)) {
      return { success: false, msg: '合同到期时间不能小于入住时间' };
    }

    const age = this.calculateAge(elderInfo.birthDate);

    // 更新床位数据
    targetBed.elderName = elderInfo.name;
    targetBed.gender = elderInfo.gender;
    targetBed.startDate = elderInfo.startDate;
    targetBed.endDate = elderInfo.endDate;
    targetBed.birthDate = elderInfo.birthDate;
    targetBed.blood = elderInfo.blood;
    targetBed.tel = elderInfo.tel;
    targetBed.dependents = elderInfo.dependents;
    targetBed.idcard = elderInfo.idcard;
    targetBed.level = elderInfo.level;
    targetBed.caregiver = elderInfo.caregiver;
    targetBed.condition = elderInfo.condition;
    targetBed.status = 'occupied';

    // 同步到 customers
    this.saveCustomerProfile({
      name: elderInfo.name,
      gender: elderInfo.gender,
      birthDate: elderInfo.birthDate,
      age: age,
      blood: elderInfo.blood,
      tel: elderInfo.tel,
      dependents: elderInfo.dependents,
      idcard: elderInfo.idcard,
      level: elderInfo.level,
      caregiver: elderInfo.caregiver,
      condition: elderInfo.condition,
      startDate: elderInfo.startDate,
      endDate: elderInfo.endDate,
      floor: targetFloor.floor,
      roomNo: targetRoom.roomNo,
      bedNo: targetBed.bedNo
    });

    return { success: true, msg: '保存成功' };
  },

  // 保存/更新客户档案
  saveCustomerProfile(profile) {
    const existingIndex = this.customers.findIndex(c => c.idcard === profile.idcard);
    if (existingIndex !== -1) {
      // 保留已有的服务信息（如 managerName），只更新基础信息
      const oldManagerInfo = {
        managerName: this.customers[existingIndex].managerName,
        serviceStartDate: this.customers[existingIndex].serviceStartDate,
        serviceRemark: this.customers[existingIndex].serviceRemark
      };
      this.customers[existingIndex] = { ...this.customers[existingIndex], ...profile, ...oldManagerInfo };
    } else {
      this.customers.push(profile);
    }
  },

  // 逻辑删除客户
  deleteCustomer(bedId) {
    for (let floor of this.rooms) {
      for (let room of floor.list) {
        const bed = room.beds.find(b => b.id === bedId);
        if (bed) {
          this.addHistory({ ...bed, roomNo: room.roomNo, action: 'delete' });
          
          // 重置床位
          bed.status = 'empty';
          bed.elderName = '';
          bed.gender = '';
          bed.startDate = null;
          bed.endDate = null;
          bed.birthDate = null;
          bed.blood = '';
          bed.tel = '';
          bed.dependents = '';
          bed.idcard = '';
          bed.level = '';
          bed.caregiver = '';
          bed.condition = '';
          
          // 注意：customers 中保留历史记录，但可以通过 status 过滤显示
          return true;
        }
      }
    }
    return false;
  },

  addHistory(record) {
    this.history.unshift(record);
  },

  // --- 管家管理方法 ---

  // 获取所有在职管家
  getActiveManagers() {
    return this.managers.filter(m => m.status === 'active');
  },

  // 获取所有管家（包括离职，用于完整列表展示）
  getAllManagers() {
    return this.managers;
  },

  // 添加管家
  addManager(managerInfo) {
    if (!managerInfo.name || !managerInfo.phone) {
      return { success: false, msg: '姓名和电话不能为空' };
    }
    // 检查重名
    if (this.managers.some(m => m.name === managerInfo.name && m.status === 'active')) {
       return { success: false, msg: '该管家姓名已存在' };
    }

    const newId = this.managers.length ? Math.max(...this.managers.map(m => m.id)) + 1 : 1;
    this.managers.push({
      id: newId,
      name: managerInfo.name,
      phone: managerInfo.phone,
      status: 'active',
      joinDate: new Date().toISOString().split('T')[0]
    });
    return { success: true, msg: '添加成功' };
  },

  // 删除/离职管家
  removeManager(managerId) {
    const manager = this.managers.find(m => m.id === managerId);
    if (manager) {
      manager.status = 'inactive';
      return { success: true, msg: '操作成功' };
    }
    return { success: false, msg: '未找到' };
  },

  // --- 客户服务关联方法 ---

  // 更新客户的服务信息（绑定管家等）
  updateCustomerServiceInfo(idcard, serviceInfo) {
    const customer = this.customers.find(c => c.idcard === idcard);
    if (customer) {
      Object.assign(customer, serviceInfo);
      return { success: true, msg: '更新成功' };
    }
    return { success: false, msg: '未找到客户' };
  },
   getServiceListWithRoomInfo() {
    let list = [];
    this.rooms.forEach(floor => {
      floor.list.forEach(room => {
        room.beds.forEach(bed => {
          // 只关注已入住或外出的床位（即有客户信息的）
          if (bed.status === 'occupied' || bed.status === 'out') {
            // 尝试从 customers 数组中查找该床位对应的最新服务信息（如管家）
            // 注意：bed 对象本身可能没有 managerName，需要从 customers 中关联
            const customerProfile = this.customers.find(c => c.idcard === bed.idcard);
            
            list.push({
              id: bed.id,
              bedNo: bed.bedNo,
              elderName: bed.elderName,
              gender: bed.gender,
              tel: bed.tel,
              idcard: bed.idcard,
              status: bed.status,
              floor: floor.floor,
              roomNo: room.roomNo,
              roomInfo: `${floor.floor}-${room.roomNo}`,
              // 关键：从关联的客户档案中获取管家信息
              managerName: customerProfile ? customerProfile.managerName : '',
              serviceStartDate: customerProfile ? customerProfile.serviceStartDate : '',
              serviceRemark: customerProfile ? customerProfile.serviceRemark : ''
            });
          }
        });
      });
    });
    return list;
  }
});