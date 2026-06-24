## 数据结构和算法简介

为了提升程序性能

* 数据结构

  > 同样的数据**不同的组织方式**就是数据结构
  >
  > 就是存储和组织数据的方式, 分为: **线性结构** 和 **非线性结构**

* 算法

  > 就是**解决问题的思路和方法**, 它具有独立性, 即: 它不依赖语言, 而是解决问题的思路. Java能做, Python也能做.
>
  > eg：穷举法

  * 特性

    > 有输入, 有输出, 有穷性, 确定性, 可行性.

    ![1780879707799](D:\software\Typora\Typora图片\1780879707799.png)
  
  * 如何衡量算法的优劣
  
    > ==**大O标记法,**== 即: 将次要条件都省略掉, 最终形成1个表达式. 
  >
    > **主要条件:**随着问题规模变化而==**变化**==的.
  >
    > **次要条件:**随则问题规模变化而==**不变**==的.

![1780882098543](D:\software\Typora\Typora图片\1780882098543.png)


     and有一个短路的功能，前面条件如果是false就会不进行后面条件
    
    对于同一问题，我们给出了两种解决算法，在两种算法的实现中， 我们对程序执行的时间进行了测算，发现两段程序执行的时间相差悬殊（方法一3.5分钟相比于方法二2秒)
  由此我们可以得出结论：实现算法程序的执行时间可以反应出算法的效率，即算法的优劣

  * 最优和最坏时间复杂度
  
    > 如非特殊说明, 我们考虑的都是 **最坏时间复杂度**, 因为它是算法的一种保证.
    >
  > 而最优时间复杂度是算法的 最理想, 最乐观的状况, 没有太大的参考价值.

* 常见的时间复杂度如下
  
    > **从最优到最坏分别是:** 
    >
    > O(1) -> O(logn) -> O(n) -> O(n logn) -> O(n²) -> O(n³)
    >
    > 常数阶 -> 对数阶 -> 线性阶 -> 线性对数阶 -> 平方阶 -> 立方阶
  
  常见的空间复杂度如下
  
  > **了解即可, 因为服务器(内存)资源一般是足够的**
  >
  > **从最优到最坏分别是:** 
  >
  > O(1) -> O(logn) -> O(n)  -> O(n²) -> O(n³)

常见的**空间复杂度**：

一个算法在运行过程中临时占用存储空间的大小

平方阶O(n^2)

## 数据结构分类

![1780887190395](D:\software\Typora\Typora图片\1780887190395.png)

![1780887371062](D:\software\Typora\Typora图片\1780887371062.png)

### 数据结构与算法的关系

1. 数据结构只是静态的描述了数据元素之间的关系，是存储和组织数据的方式。
2. 高效的程序需要在数据结构的基础上设计和选择算法
3. 算法是为了解决实际问题而设计的，数据结构是算法需要处理问题的载体
   最常用的数据运算有五种：
   插入，删除，修改，查找，排序等
4. 数据结构+算法=程序

* 图解

  ![1742443857120](assets/1742443857120.png)

* 分类

  > 数据结构 = 存储, 组织数据的方式, 是算法解决问题时的载体.

  * 线性结构：

    > 数据结构中各个节点具有线性关系
    >
    > **特点:** 每个节点都只能有1个前驱, 1个后继节点.
  >
    > **例如:** 顺序表(栈, 队列), 链表

  * 非线性结构
  
    > 数据结构中各个结点之间具有多个对应关系
    >
    > **特点:** 每个节点都可以有多个前驱, 多个后继节点.
    >
    > **例如:** 树, 图 



内存中的存储结构

列表更适合存相同类型的数据

## 线性结构存储数据的方式

* 图解

  ![1742449680820](assets/1742449680820.png)

  ```
  eg: 
  my_list = [10,20,30]
  
  mylist = ['a',10,True]
  ```

  

* 顺序表存储方式详解

  * 一体式存储--（元素的字节数一样）存数据，不存地址值

    ![1742449752895](assets/1742449752895.png)

  * 分离式存储--不存数据，存地址值

    ![1742449775956](assets/1742449775956.png)

无论一体式结构还是分离式结构，顺序表在获取数据的时候直接通过下标偏移就可以找到数据所在
空间的地址，而无需遍历后才可以获取地址.所以顺序表在获取地址操作时的**时间复杂度：O(1)**

## 顺序表的存储方式

* 解释

  顺序表有  **数据区** 和 **信息区**两部分组成.

* 特点

  * 数据区 和 信息区在一起的 -> 一体式存储(**扩容时只能整体搬迁**)
  * 数据取货 和 信息区分开存储的 -> 分离式存储(**可以直接让信息区指向新的 数据区即可, 不用整体搬迁**).

* 顺序表扩容策略

  > 思路1: 每次增加固定的容量.        **拿时间换空间**

  > 思路2: 每次扩容, 容量翻倍.         **拿空间换时间**

![1780901334499](D:\software\Typora\Typora图片\1780901334499.png)



## 递归入门

函数（方法）自己调用自己的情况 就叫递归

eg:求阶乘

### 核心要点:

1.递归必须要有出口，否则容易造成死递归.
2.递归调用次数不能过多，否则容易造成死递归.
3.递归必须有规律.
要搞定递归，掌握两点:
1.分析出口.
2.找规律.

```
#场景1:递归入门案例.
2 usages
def show():
	print('我是show函数!')
	show()
# 函数自己调用自己 =递归
if __name__='__main__':
	show()
```





## 线性结构之链表介绍

链表是由节点组成的一条式子。

也就是链表相当于是一些独立的节点，只不过每个节点前后有关联

单向链表、单向循环链表、



* 概述

  > 链表属于 线性结构, 在存储时 不要求连续的内存空间, 只要有地儿就行. 
  > 可以简单理解为, 它是用来解决顺序表的弊端的(必须要有足够的连续空间, 否则扩容失败.)

* 组成

  > 链表 由 节点 组成.  节点又分为 **数值域**(元素域) 和 **地址域**(链接域), 根据节点不同, 链表可以分为 四大类.

* 图解

  ![1742458618651](assets/1742458618651.png)

  ![1742458631223](assets/1742458631223.png)

## 自定义代码模拟链表

```python
"""
案例: 自定义代码模拟链表

链表介绍:
    概述:
        它属于数据结构之 线性结构的一种, 每个节点都只能有 1个前驱 和 1个后继节点.
    作用:
        用于优化顺序表的弊端(如果没有足够的连续的内存空间, 会导致扩容失败)
        链表扩容时, 有地儿就行, 连不连续无所谓.
    组成:
        由 节点 组成, 其中节点由 元素域(数值域) 和 链接域(地址域)组成.
    分类:
        根据 节点类型不同, 链表主要分为:
        单向链表: 节点由1个数值域 和 1个地址域组成, 前边节点的地址域存储的是后续节点的地址, 最后1个节点的地址域为 None
        单向循环链表:
        双向链表:
        双向循环链表:
        详见今日随堂图片.

自定义代码模拟链表, 思路分析:
    1. 自定义SingleNode类, 表示 节点类.
        属性:
            item   数值域(元素域)
            next   地址域(链接域)

    2. 自定义SingleLinkedList类, 表示: 链表
        属性:
            head  表示头结点, 指向第1个节点.
        行为:
            is_empty(self) 链表是否为空
            length(self) 链表长度
            travel(self. ) 遍历整个链表
            add(self, item) 链表头部添加元素
            append(self, item) 链表尾部添加元素
            insert(self, pos, item) 指定位置添加元素
            remove(self, item) 删除节点
            search(self, item) 查找节点是否存在

    3. 测试.
"""

# 1. 自定义SingleNode类, 表示 节点类.
class SingleNode:
    # 初始化属性
    def __init__(self, item):
        self.item = item        # 元素域(数值域)
        self.next = None        # 链接域(地址域)


# 2. 自定义SingleLinkedList类, 表示: 链表
class SingleLinkedList:
    # 1. 初始化属性.
    def __init__(self, node=None):
        self.head = node      # 链表的 头结点, 指向第1个节点.

    # 2. is_empty(self) 链表是否为空
    def is_empty(self):
        # 思路: 判断头结点是否为None, 如果为None, 则链表为空.
        # 写法1: if else
        # if self.head is None:
        #     return True
        # else:
        #     return False

        # 写法2: 三元表达式
        # return True if self.head is None else False

        # 写法3: 最终版.
        return self.head is None
        # return self.head == None    # 能用, 但是不推荐

    # 3. length(self) 链表长度
    def length(self):
        # 3.1 创建游标(表示当前节点), 默认从头结点开始.
        cur = self.head
        # 3.2 定义计数器.
        count = 0
        # 3.3 开始遍历, 只要当前节点不为空, 就一直循环.
        while cur is not None:
            # 3.4 计数器 + 1, 然后 cur指向下个节点.
            count += 1
            cur = cur.next
        # 3.5 循环结束, 列表长度已经获取了, 返回即可.
        return count

    # 4. travel(self. ) 遍历整个链表
    def travel(self):
        # 4.1 创建游标(表示当前节点), 默认从头结点开始.
        cur = self.head
        # 4.2 只要当前节点不为空, 就一直循环.
        while cur is not None:
            # 4.3 打印当前节点的数值域.
            print(f'数值域: {cur.item}')
            # 4.4 修改当前节点, 然后 cur指向下个节点.
            cur = cur.next

    # 5. add(self, item) 链表头部添加元素
    def add(self, item):
        # 5.1 创建新节点
        new_node = SingleNode(item)
        # 5.2 设置新节点的地址域 指向 头结点
        new_node.next = self.head
        # 5.3 设置头结点指向新节点.
        self.head = new_node

    # 6. append(self, item) 链表尾部添加元素
    def append(self, item):
        # 6.1 封装新节点.
        new_node = SingleNode(item)
        # 6.2 判断列表如果为空, 直接设置当前节点为头结点即可.
        if self.is_empty():
            self.head = new_node
        else:
            # 6.3 走到这里, 说明链表不为空, 需要找到尾结点.
            # 6.4 创建游标(表示当前节点), 默认从头结点开始.
            cur = self.head
            # 6.4 开始遍历, 只要当前节点不为空, 就一直循环.
            while cur.next is not None:
                # 6.5 游标后移.
                cur = cur.next
            # 6.6 走到这里 cur就是最后1个节点, 设置它的地址域指向新节点即可
            cur.next = new_node

    # 7. insert(self, pos, item) 指定位置添加元素
    def insert(self, pos, item):
        # 7.1 判断索引是否越界, 如果 <= 0 往前加.
        if pos <= 0:
            self.add(item)
        # 7.2 如果索引是 >= 长度的, 就往后加.
        elif pos >= self.length():
            self.append(item)
        else:
            # 7.3 走这里, 说明索引合法, 即: 中间的值. 需找到插入位置前的哪个元素.
            # 7,4 创建游标(表示当前节点), 默认从头结点开始.
            cur = self.head
            # 7.5 定义变量, 记录当前节点的位置(可以理解为索引, 但是不是, 因为链表没有索引)
            count = 0
            # 7.6 开始遍历, 只要 当前节点的位置 < pos , 就一直循环.
            while count < pos - 1:
                # 7.7 走这里, 说明还没有找到插入前的哪个节点, 就: 节点后移, 计数器+1
                cur = cur.next
                count += 1
            # 7.8 走到这里, cur就是插入位置前的那个节点. 先封装内容为新节点.
            new_node = SingleNode(item)
            # 7.9 设置 新节点的地址域 指向 插入位置前那个节点的 地址域
            new_node.next = cur.next
            # 7.10 设置 插入位置前的那个节点的地址域 指向 新节点
            cur.next = new_node

    # 8. remove(self, item) 删除节点
    def remove(self, item):
        # 8.1 创建游标(表示当前节点), 默认从头结点开始.
        cur = self.head
        # 8.2 定义变量, 记录要删除节点的 前驱节点.
        pre = None
        # 8.3 开始遍历, 只要 当前节点不为空, 就一直循环.
        while cur is not None:
            # 8.4 判断当前节点是否是要删除的节点.
            if cur.item == item:
                # 8.5 判断要删除的节点是否是头结点.
                if cur == self.head:
                    # 8.6 直接设置头结点为 当前节点的下个节点即可.
                    self.head = cur.next
                else:
                    # 8.7 走到这里,说明要删除的节点不是头结点. 直接设置 前驱节点的地址域 指向 当前节点的地址域即可.
                    pre.next = cur.next
                    cur.next = None     # 删除节点, 断开链接.
                # 8.8 走这里, 说明删除成功, 直接返回即可, 即: 结束程序.
                return
            else:
                # 8.9 走这里, 说明当前节点不是要删除的节点, 就: 游标后移, 前驱节点后移.
                pre = cur
                cur = cur.next

    # 9. search(self, item) 查找节点是否存在
    def search(self, item):
        # 9.1 创建游标(表示当前节点), 默认从头结点开始.
        cur = self.head
        # 9.2 只要当前节点不为空, 就一直循环.
        while cur is not None:
            # 9.3 判断当前节点是否是要找的节点, 如果是就返回True
            if cur.item == item:
                return True
            # 9.4 如果当前节点不是要找的节点, 就: 游标后移.
            cur = cur.next
        # 9.5 走到这里, 所以节点都找完了, 还没找到, return False
        return False

# 3. 在main中测试
if __name__ == '__main__':
    # # 3.1 测试节点类.
    # node1 = SingleNode(10)
    # # 3.2 打印当前节点的 元素域(数值域) 和 链接域(地址域)
    # print(f'元素域(数值域): {node1.item}')    # 10
    # print(f'链接域(地址域): {node1.next}')    # None
    # print(f'node1对象: {node1}')            # 地址值, 可以重写 str魔法方法改为打印属性值.
    # print(f'node1的类型: {type(node1)}')
    # print('-' * 23)
    #
    # # 3.2 测试链表类.
    # # my_linkedlist = SingleLinkedList()
    # my_linkedlist = SingleLinkedList(node1)
    # print(f'头结点为: {my_linkedlist.head}')
    # print(f'头结点的元素域: {my_linkedlist.head.item}')    # 10
    # print(f'头结点的地址域: {my_linkedlist.head.next}')    # None


    # 4. 完整测试.
    # 4.1 创建节点类.
    node1 = SingleNode('乔峰')

    # 4.2 将上述的节点作为头结点, 创建链表.
    my_linkdlist = SingleLinkedList(node1)
    # my_linkdlist = SingleLinkedList()

    # 4.3 打印头结点.
    # print(f'头结点为: {my_linkdlist.head}')
    # print(f'头结点的数值域为: {my_linkdlist.head.item}')
    print('-' * 23)

    # 4.4 测试链表是否为空.
    print(my_linkdlist.is_empty())
    print('-' * 23)

    # 4.7 测试(往头部)添加元素.
    my_linkdlist.add('虚竹')
    my_linkdlist.add('段誉')
    print('-' * 23)

    # 4.8 测试(往尾部)添加元素.
    my_linkdlist.append('王语嫣')
    my_linkdlist.append('穆婉清')
    print('-' * 23)

    # 4.9 测试(指定位置)添加元素.
    my_linkdlist.insert(-3, '小龙女')
    my_linkdlist.insert(10, '尹志平')
    my_linkdlist.insert(2, '阿朱')
    print('-' * 23)

    # 4.10 测试删除元素.
    my_linkdlist.remove('小龙女')
    my_linkdlist.remove('尹志平')
    my_linkdlist.remove('乔峰')
    print('-' * 23)

    # 4.11 测试查找元素.
    print(my_linkdlist.search('段誉'))    # True
    print(my_linkdlist.search('乔峰'))    # False
    print('-' * 23)


    # 4.5 测试链表长度.
    print(f'链表长度为: {my_linkdlist.length()}')
    print('-' * 23)

    # 4.6 测试遍历链表.
    my_linkdlist.travel()
    print('-' * 23)

```



![1780919550222](D:\software\Typora\Typora图片\1780919550222.png)

![1780920047497](D:\software\Typora\Typora图片\1780920047497.png)