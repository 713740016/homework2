// 資料管理模組
const DataManager = {
    // 從 localStorage 讀取資料
    loadData() {
        const students = localStorage.getItem('students');
        const assignments = localStorage.getItem('assignments');
        const homeworkStatus = localStorage.getItem('homeworkStatus');

        return {
            students: students ? JSON.parse(students) : [],
            assignments: assignments ? JSON.parse(assignments) : [],
            homeworkStatus: homeworkStatus ? JSON.parse(homeworkStatus) : {}
        };
    },

    // 儲存資料到 localStorage
    saveData(data) {
        localStorage.setItem('students', JSON.stringify(data.students));
        localStorage.setItem('assignments', JSON.stringify(data.assignments));
        localStorage.setItem('homeworkStatus', JSON.stringify(data.homeworkStatus));
    },

    // 新增學生
    addStudent(name) {
        const data = this.loadData();
        if (!data.students.includes(name)) {
            data.students.push(name);
            this.saveData(data);
            return true;
        }
        return false;
    },

    // 刪除學生
    deleteStudent(name) {
        const data = this.loadData();
        data.students = data.students.filter(s => s !== name);
        // 刪除該學生的所有作業狀態
        Object.keys(data.homeworkStatus).forEach(key => {
            if (key.startsWith(name + '_')) {
                delete data.homeworkStatus[key];
            }
        });
        this.saveData(data);
    },

    // 新增作業
    addAssignment(name) {
        const data = this.loadData();
        if (!data.assignments.includes(name)) {
            data.assignments.push(name);
            this.saveData(data);
            return true;
        }
        return false;
    },

    // 刪除作業
    deleteAssignment(name) {
        const data = this.loadData();
        data.assignments = data.assignments.filter(a => a !== name);
        // 刪除該作業的所有狀態
        Object.keys(data.homeworkStatus).forEach(key => {
            if (key.endsWith('_' + name)) {
                delete data.homeworkStatus[key];
            }
        });
        this.saveData(data);
    },

    // 更新作業繳交狀態
    updateStatus(studentName, assignmentName, status) {
        const data = this.loadData();
        const key = `${studentName}_${assignmentName}`;
        if (status) {
            data.homeworkStatus[key] = true;
        } else {
            delete data.homeworkStatus[key];
        }
        this.saveData(data);
    },

    // 取得作業繳交狀態
    getStatus(studentName, assignmentName) {
        const data = this.loadData();
        const key = `${studentName}_${assignmentName}`;
        return data.homeworkStatus[key] || false;
    },

    // 清除所有資料
    clearAll() {
        localStorage.removeItem('students');
        localStorage.removeItem('assignments');
        localStorage.removeItem('homeworkStatus');
    }
};

