#define STRICT
#define WIN32_LEAN_AND_MEAN
#include <iostream>
#include <vector>
#include <string>
#include <fstream>
#include <sstream>
#include <iomanip>
#include <windows.h>
#include <map>
#include <limits>
#include <algorithm>
#include <shellapi.h>

// 控件ID
#define ID_SEARCH_EDIT 101
#define ID_SEARCH_BUTTON 102
#define ID_RESULT_LIST 103
#define ID_SEARCH_TYPE_COMBO 104
#define ID_STATIC_LABEL 105
#define ID_STATISTICS_BUTTON 106

struct Student {
    std::string className;     // 班级
    int id;                    // 学号
    std::string name;          // 姓名
    std::string gender;        // 性别
    std::string phone;         // 手机号码
    std::string address;       // 家庭住址
    std::string highSchool;    // 高中
    int gradYear;              // 毕业年份
    std::string province;      // 所在省
    std::string city;          // 所在市
    std::string university;    // 大学
    std::string degree;        // 学位
    std::string major;         // 专业
    int expGradYear;          // 预计毕业年份
    std::string birthday;      // 出生日期
};

class StudentDatabase {
private:
    std::vector<Student> students;

public:
    void loadData() {
        // 从文件读取数据并存储在 students 向量中
        Student s;
        s = { "班级1班", 1, "钱同学", "女", "18852531278", "地址1",
             "江苏省某中学", 2024, "江苏省", "某市", "某大学",
             "本科", "某专业", 2028, "6月23日" };
        students.push_back(s);
        // 其他学生数据...
    }

    // 各种搜索方法...
    std::vector<Student> searchByName(const std::string& name) {
        std::vector<Student> results;
        for (const auto& student : students) {
            if (student.name.find(name) != std::string::npos) {
                results.push_back(student);
            }
        }
        return results;
    }

    // 其他搜索方法...

    std::string getStatistics() {
        // 统计信息实现...
        return "";
    }

    std::string formatStudent(const Student& s) {
        std::stringstream ss;
        ss << "----------------------------------------\n";
        ss << "个人信息:\n";
        ss << "班级: " << s.className << "\n";
        ss << "学号: " << s.id << "\n";
        ss << "姓名: " << s.name << "\n";
        ss << "性别: " << s.gender << "\n";
        ss << "出生日期: " << s.birthday << "\n";
        ss << "联系方式: " << s.phone << "\n";
        ss << "地址: " << s.address << "\n";
        ss << "\n教育信息:\n";
        ss << "高中: " << s.highSchool << "\n";
        ss << "高中毕业年份: " << s.gradYear << "\n";
        ss << "大学所在地: " << s.province << s.city << "\n";
        ss << "就读大学: " << s.university << "\n";
        ss << "学位: " << s.degree << "\n";
        ss << "专业: " << s.major << "\n";
        ss << "预计毕业年份: " << s.expGradYear << "\n";
        ss << "----------------------------------------\n";
        return ss.str();
    }

    const std::vector<Student>& getAllStudents() const {
        return students;
    }
};

// 全局变量
HWND g_hSearchEdit;
HWND g_hSearchButton;
HWND g_hResultList;
HWND g_hSearchTypeCombo;
HWND g_hStatisticsButton;
StudentDatabase g_db;
HFONT g_hFont;

// 调整控件位置和大小的函数
void AdjustControls(HWND hwnd, int width, int height) {
    // 调整控件位置...
    // 消除未使用参数警告
    (void)hwnd;
    (void)width;
    (void)height;
    
    // 实际调整控件位置的代码将放在这里
    // TODO: 实现控件位置调整逻辑
}

// 设置子窗口字体的回调函数
BOOL CALLBACK SetChildFont(HWND hwnd, LPARAM lParam) {
    SendMessage(hwnd, WM_SETFONT, (WPARAM)lParam, TRUE);
    return TRUE;
}

// 窗口过程函数
LRESULT CALLBACK WindowProc(HWND hwnd, UINT uMsg, WPARAM wParam, LPARAM lParam) {
    switch (uMsg) {
    case WM_CREATE:
        {
            // 设置字体
            g_hFont = CreateFontA(16, 0, 0, 0, FW_NORMAL, FALSE, FALSE, FALSE, 
                               DEFAULT_CHARSET, OUT_DEFAULT_PRECIS, 
                               CLIP_DEFAULT_PRECIS, DEFAULT_QUALITY, 
                               DEFAULT_PITCH | FF_DONTCARE, "Microsoft YaHei");

            // 创建控件...
            // 查询类型标签
            CreateWindowA(
                "STATIC", "查询类型:",
                WS_VISIBLE | WS_CHILD,
                20, 20, 100, 30,
                hwnd, (HMENU)ID_STATIC_LABEL, NULL, NULL
            );

            // 查询类型下拉框
            g_hSearchTypeCombo = CreateWindowA(
                "COMBOBOX", "",
                WS_VISIBLE | WS_CHILD | CBS_DROPDOWNLIST | CBS_HASSTRINGS | WS_VSCROLL,
                130, 20, 200, 200,
                hwnd, (HMENU)ID_SEARCH_TYPE_COMBO, NULL, NULL
            );

            // 添加查询选项
            SendMessageA(g_hSearchTypeCombo, CB_ADDSTRING, 0, (LPARAM)"按姓名查询");
            SendMessageA(g_hSearchTypeCombo, CB_ADDSTRING, 0, (LPARAM)"按学号查询");
            SendMessageA(g_hSearchTypeCombo, CB_ADDSTRING, 0, (LPARAM)"按学校查询");
            SendMessageA(g_hSearchTypeCombo, CB_ADDSTRING, 0, (LPARAM)"按专业查询");
            SendMessageA(g_hSearchTypeCombo, CB_ADDSTRING, 0, (LPARAM)"按省份查询");
            SendMessageA(g_hSearchTypeCombo, CB_ADDSTRING, 0, (LPARAM)"按生日查询");
            SendMessageA(g_hSearchTypeCombo, CB_SETCURSEL, 0, 0);

            // 搜索输入框
            g_hSearchEdit = CreateWindowA(
                "EDIT", "",
                WS_VISIBLE | WS_CHILD | WS_BORDER | ES_AUTOHSCROLL,
                350, 20, 300, 30,
                hwnd, (HMENU)ID_SEARCH_EDIT, NULL, NULL
            );

            // 搜索按钮
            g_hSearchButton = CreateWindowA(
                "BUTTON", "查询",
                WS_VISIBLE | WS_CHILD | BS_PUSHBUTTON,
                660, 20, 100, 30,
                hwnd, (HMENU)ID_SEARCH_BUTTON, NULL, NULL
            );

            // 统计按钮
            g_hStatisticsButton = CreateWindowA(
                "BUTTON", "显示统计信息",
                WS_VISIBLE | WS_CHILD | BS_PUSHBUTTON,
                770, 20, 120, 30,
                hwnd, (HMENU)ID_STATISTICS_BUTTON, NULL, NULL
            );

            // 分隔线
            CreateWindowA(
                "STATIC", "",
                WS_VISIBLE | WS_CHILD | SS_ETCHEDHORZ,
                10, 60, 980, 1,
                hwnd, NULL, NULL, NULL
            );

            // 结果列表
            g_hResultList = CreateWindowA(
                "LISTBOX", "",
                WS_VISIBLE | WS_CHILD | WS_BORDER | LBS_NOTIFY | WS_VSCROLL | WS_HSCROLL | LBS_HASSTRINGS,
                10, 70, 980, 500,
                hwnd, (HMENU)ID_RESULT_LIST, NULL, NULL
            );

            // 设置控件字体
            EnumChildWindows(hwnd, (WNDENUMPROC)SetChildFont, (LPARAM)g_hFont);

            // 加载学生数据
            g_db.loadData();

            // 显示所有学生
            std::string allStudents;
            for (const auto& student : g_db.getAllStudents()) {
                allStudents += g_db.formatStudent(student);
            }
            SetWindowTextA(g_hResultList, allStudents.c_str());
        }
        break;

    case WM_SIZE:
        {
            RECT rect;
            GetClientRect(hwnd, &rect);
            AdjustControls(hwnd, rect.right, rect.bottom);
        }
        break;

    case WM_COMMAND:
        {
            // 命令处理...
        }
        break;

    case WM_DESTROY:
        DeleteObject(g_hFont);
        PostQuitMessage(0);
        break;

    default:
        return DefWindowProcA(hwnd, uMsg, wParam, lParam);
    }
    return 0;
}

int WINAPI WinMain(HINSTANCE hInstance, HINSTANCE hPrevInstance, LPSTR lpCmdLine, int nCmdShow) {
    // 设置控制台输出代码页为UTF-8以支持中文显示
    SetConsoleOutputCP(CP_UTF8);
    
    // 注册窗口类
    const char CLASS_NAME[] = "StudentDatabaseWindow";
    
    WNDCLASSA wc = {};
    wc.lpfnWndProc = WindowProc;
    wc.hInstance = hInstance;
    wc.lpszClassName = CLASS_NAME;
    wc.hCursor = LoadCursorA(NULL, (LPCSTR)IDC_ARROW);
    wc.hbrBackground = (HBRUSH)(COLOR_WINDOW + 1);
    
    RegisterClassA(&wc);

    // 创建窗口
    HWND hwnd = CreateWindowExA(
        0,                          // 扩展样式
        CLASS_NAME,                 // 类名
        "学生信息查询系统",         // 窗口标题
        WS_OVERLAPPEDWINDOW,        // 窗口样式
        CW_USEDEFAULT, CW_USEDEFAULT, 1000, 700, // 位置和大小
        NULL,       // 父窗口
        NULL,       // 菜单
        hInstance,  // 实例句柄
        NULL        // 附加数据
    );

    if (hwnd == NULL) {
        return 0;
    }

    // 显示窗口
    ShowWindow(hwnd, nCmdShow);
    UpdateWindow(hwnd);

    // 消息循环
    MSG msg = {};
    while (GetMessage(&msg, NULL, 0, 0)) {
        TranslateMessage(&msg);
        DispatchMessage(&msg);
    }

    return 0;
}
