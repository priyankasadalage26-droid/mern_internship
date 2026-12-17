&#x09;**ASSIGNMENT1 - DAY3**



mysql> show databases;

+--------------------+

| Database           |

+--------------------+

| bank\_db            |

| classwork          |

| db                 |

| db\_lab3            |

| db\_lab\_exp4        |

| db\_lab\_exp5        |

| db\_lab\_exp6        |

| db\_lab\_exp7        |

| ecommerce          |

| information\_schema |

| mysql              |

| performance\_schema |

| sys                |

+--------------------+

13 rows in set (0.00 sec)



mysql> create database mern\_web\_db;

Query OK, 1 row affected (0.01 sec)



mysql> use mern\_web\_db;

Database changed



**Q1.create tables for departments and users**

mysql> create table Departments(department\_id int primary key auto\_increment,

&#x20;   -> department\_name varchar(50) unique not null,

&#x20;   -> location varchar(50) not null);

Query OK, 0 rows affected (0.04 sec)



mysql> create table Users(id int primary  KEY AUTO\_INCREMENT,

&#x20;   -> first\_name VARCHAR(50) NOT NULL,

&#x20;   -> last\_name VARCHAR(50) NOT NULL,

&#x20;   -> email VARCHAR(100) UNIQUE NOT NULL,

&#x20;   -> phone VARCHAR(15) UNIQUE,

&#x20;   -> city VARCHAR(50) NOT NULL,

&#x20;   -> role ENUM('ADMIN', 'STAFF') DEFAULT 'STAFF',

&#x20;   -> is\_active BOOLEAN DEFAULT TRUE,

&#x20;   -> department\_id INT,foreign key(department\_id) references Departments(department\_id),

&#x20;   -> created\_at TIMESTAMP DEFAULT CURRENT\_TIMESTAMP);

Query OK, 0 rows affected (0.04 sec)



&#x20;**Q2 insert in departments and users**

mysql> insert into Departments values(1, 'IT', 'Pune');

Query OK, 1 row affected (0.01 sec)



mysql> insert into Departments values   (2 ,'HR' ,'Mumbai');

Query OK, 1 row affected (0.01 sec)



mysql> insert into Departments values   (3 ,'Finance','Nashik');

Query OK, 1 row affected (0.00 sec)



mysql> insert into Departments values   (4 ,'Marketing', 'Nagpur');

Query OK, 1 row affected (0.02 sec)



mysql> insert into Departments values   (5, 'Sales', 'Kolhapur');

Query OK, 1 row affected (0.02 sec)



mysql> insert into Users values(101,'Rahul',' Patil', 'rahul@example.com',' 9000000001', 'Pune', 'ADMIN',1, 1,now());

Query OK, 1 row affected (0.00 sec)



mysql> insert into Departments values(102,'Priya',' Sharma', 'priya@example.com', '9000000002', 'Mumbai', 'STAFF',1, 2,now());

ERROR 1136 (21S01): Column count doesn't match value count at row 1

mysql> insert into Users values(102,'Priya',' Sharma', 'priya@example.com', '9000000002', 'Mumbai', 'STAFF',1, 2,now());

Query OK, 1 row affected (0.00 sec)



mysql> insert into Users values(103,'Amit',' Deshmukh', 'amit@example.com', '9000000003', 'Pune', 'STAFF',1,1,now());

Query OK, 1 row affected (0.00 sec)



mysql> insert into Users values(104,'Sneha',' Joshi', 'sneha@example.com', '9000000004' ,'Nashik' ,'STAFF' ,1,3,now());

Query OK, 1 row affected (0.01 sec)



mysql> insert into Users values(105,'Rohan',' Shinde', 'rohan@example.com', '9000000005',' Mumbai',' ADMIN' ,1,2,now());

ERROR 1265 (01000): Data truncated for column 'role' at row 1

mysql> insert into Users values(106,'Neha ','Pawar',' neha@example.com', '9000000006', 'Pune',' STAFF' ,1,1,now());

ERROR 1265 (01000): Data truncated for column 'role' at row 1

mysql> INSERT INTO Users VALUES(106,'Neha','Pawar','neha@example.com','9000000006','Pune','STAFF',1,1,NOW());

Query OK, 1 row affected (0.02 sec)



mysql> INSERT INTO Users VALUES(107,'Akash','Kadam','akash@example.com','9000000007','Nagpur','STAFF',1,4,NOW());

Query OK, 1 row affected (0.01 sec)



mysql> INSERT INTO Users VALUES(108,'Pooja','Jadhav','pooja@example.com','9000000008','Kolhapur','STAFF',1,5,NOW());

Query OK, 1 row affected (0.02 sec)



mysql> INSERT INTO Users VALUES(109,'Aditya','More','aditya@example.com','9000000009','Pune','STAFF',1,1,NOW());

Query OK, 1 row affected (0.01 sec)



mysql> INSERT INTO Users VALUES(110,'Sakshi','Kulkarni','sakshi@example.com','9000000010','Mumbai','ADMIN',1,2,NOW());

Query OK, 1 row affected (0.02 sec)



**Q3. Display all records from both the users and departments tables**

mysql> select \* from Departments;

+---------------+-----------------+----------+

| department\_id | department\_name | location |

+---------------+-----------------+----------+

|             1 | IT              | Pune     |

|             2 | HR              | Mumbai   |

|             3 | Finance         | Nashik   |

|             4 | Marketing       | Nagpur   |

|             5 | Sales           | Kolhapur |

+---------------+-----------------+----------+

5 rows in set (0.00 sec)



mysql> select \* from Users;

+-----+------------+-----------+--------------------+-------------+----------+-------+-----------+---------------+---------------------+

| id  | first\_name | last\_name | email              | phone       | city     | role  | is\_active | department\_id | created\_at          |

+-----+------------+-----------+--------------------+-------------+----------+-------+-----------+---------------+---------------------+

| 101 | Rahul      |  Patil    | rahul@example.com  |  9000000001 | Pune     | ADMIN |         1 |             1 | 2026-12-16 20:06:04 |

| 102 | Priya      |  Sharma   | priya@example.com  | 9000000002  | Mumbai   | STAFF |         1 |             2 | 2026-12-16 20:08:25 |

| 103 | Amit       |  Deshmukh | amit@example.com   | 9000000003  | Pune     | STAFF |         1 |             1 | 2026-12-16 20:08:38 |

| 104 | Sneha      |  Joshi    | sneha@example.com  | 9000000004  | Nashik   | STAFF |         1 |             3 | 2026-12-16 20:08:54 |

| 106 | Neha       | Pawar     | neha@example.com   | 9000000006  | Pune     | STAFF |         1 |             1 | 2026-12-16 20:13:35 |

| 107 | Akash      | Kadam     | akash@example.com  | 9000000007  | Nagpur   | STAFF |         1 |             4 | 2026-12-16 20:13:48 |

| 108 | Pooja      | Jadhav    | pooja@example.com  | 9000000008  | Kolhapur | STAFF |         1 |             5 | 2026-12-16 20:13:59 |

| 109 | Aditya     | More      | aditya@example.com | 9000000009  | Pune     | STAFF |         1 |             1 | 2026-12-16 20:14:13 |

| 110 | Sakshi     | Kulkarni  | sakshi@example.com | 9000000010  | Mumbai   | ADMIN |         1 |             2 | 2026-12-16 20:14:32 |

+-----+------------+-----------+--------------------+-------------+----------+-------+-----------+---------------+---------------------+

9 rows in set (0.00 sec)



**Q4. Display only the first name, last name, email and phone number of all users**

mysql> select first\_name,last\_name,email,phone from Users;

+------------+-----------+--------------------+-------------+

| first\_name | last\_name | email              | phone       |

+------------+-----------+--------------------+-------------+

| Rahul      |  Patil    | rahul@example.com  |  9000000001 |

| Priya      |  Sharma   | priya@example.com  | 9000000002  |

| Amit       |  Deshmukh | amit@example.com   | 9000000003  |

| Sneha      |  Joshi    | sneha@example.com  | 9000000004  |

| Neha       | Pawar     | neha@example.com   | 9000000006  |

| Akash      | Kadam     | akash@example.com  | 9000000007  |

| Pooja      | Jadhav    | pooja@example.com  | 9000000008  |

| Aditya     | More      | aditya@example.com | 9000000009  |

| Sakshi     | Kulkarni  | sakshi@example.com | 9000000010  |

+------------+-----------+--------------------+-------------+

9 rows in set (0.00 sec)



**Q5. Display all users belonging to Pune.**

mysql> select \* from Users where city='Pune';

+-----+------------+-----------+--------------------+-------------+------+-------+-----------+---------------+---------------------+

| id  | first\_name | last\_name | email              | phone       | city | role  | is\_active | department\_id | created\_at          |

+-----+------------+-----------+--------------------+-------------+------+-------+-----------+---------------+---------------------+

| 101 | Rahul      |  Patil    | rahul@example.com  |  9000000001 | Pune | ADMIN |         1 |             1 | 2026-12-16 20:06:04 |

| 103 | Amit       |  Deshmukh | amit@example.com   | 9000000003  | Pune | STAFF |         1 |             1 | 2026-12-16 20:08:38 |

| 106 | Neha       | Pawar     | neha@example.com   | 9000000006  | Pune | STAFF |         1 |             1 | 2026-12-16 20:13:35 |

| 109 | Aditya     | More      | aditya@example.com | 9000000009  | Pune | STAFF |         1 |             1 | 2026-12-16 20:14:13 |

+-----+------------+-----------+--------------------+-------------+------+-------+-----------+---------------+---------------------+

4 rows in set (0.00 sec)



**Q6. Display all active STAFF members belonging to Pune.**

mysql> select \* from Users where city='Pune' and role='STAFF' and is\_active=TRUE;

+-----+------------+-----------+--------------------+------------+------+-------+-----------+---------------+---------------------+

| id  | first\_name | last\_name | email              | phone      | city | role  | is\_active | department\_id | created\_at          |

+-----+------------+-----------+--------------------+------------+------+-------+-----------+---------------+---------------------+

| 103 | Amit       |  Deshmukh | amit@example.com   | 9000000003 | Pune | STAFF |         1 |             1 | 2026-12-16 20:08:38 |

| 106 | Neha       | Pawar     | neha@example.com   | 9000000006 | Pune | STAFF |         1 |             1 | 2026-12-16 20:13:35 |

| 109 | Aditya     | More      | aditya@example.com | 9000000009 | Pune | STAFF |         1 |             1 | 2026-12-16 20:14:13 |

+-----+------------+-----------+--------------------+------------+------+-------+-----------+---------------+---------------------+

3 rows in set (0.00 sec)



**Q7. Display all users belonging to either Mumbai or Nashik.**

mysql> select \* from Users where city in('Mumbai','Nashik');

+-----+------------+-----------+--------------------+------------+--------+-------+-----------+---------------+---------------------+

| id  | first\_name | last\_name | email              | phone      | city   | role  | is\_active | department\_id | created\_at          |

+-----+------------+-----------+--------------------+------------+--------+-------+-----------+---------------+---------------------+

| 102 | Priya      |  Sharma   | priya@example.com  | 9000000002 | Mumbai | STAFF |         1 |             2 | 2026-12-16 20:08:25 |

| 104 | Sneha      |  Joshi    | sneha@example.com  | 9000000004 | Nashik | STAFF |         1 |             3 | 2026-12-16 20:08:54 |

| 110 | Sakshi     | Kulkarni  | sakshi@example.com | 9000000010 | Mumbai | ADMIN |         1 |             2 | 2026-12-16 20:14:32 |

+-----+------------+-----------+--------------------+------------+--------+-------+-----------+---------------+---------------------+

3 rows in set (0.00 sec)



**Q8. Display all users in ascending order of their first name.**

mysql> select \* from Users order by first\_name asc;

+-----+------------+-----------+--------------------+-------------+----------+-------+-----------+---------------+---------------------+

| id  | first\_name | last\_name | email              | phone       | city     | role  | is\_active | department\_id | created\_at          |

+-----+------------+-----------+--------------------+-------------+----------+-------+-----------+---------------+---------------------+

| 109 | Aditya     | More      | aditya@example.com | 9000000009  | Pune     | STAFF |         1 |             1 | 2026-12-16 20:14:13 |

| 107 | Akash      | Kadam     | akash@example.com  | 9000000007  | Nagpur   | STAFF |         1 |             4 | 2026-12-16 20:13:48 |

| 103 | Amit       |  Deshmukh | amit@example.com   | 9000000003  | Pune     | STAFF |         1 |             1 | 2026-12-16 20:08:38 |

| 106 | Neha       | Pawar     | neha@example.com   | 9000000006  | Pune     | STAFF |         1 |             1 | 2026-12-16 20:13:35 |

| 108 | Pooja      | Jadhav    | pooja@example.com  | 9000000008  | Kolhapur | STAFF |         1 |             5 | 2026-12-16 20:13:59 |

| 102 | Priya      |  Sharma   | priya@example.com  | 9000000002  | Mumbai   | STAFF |         1 |             2 | 2026-12-16 20:08:25 |

| 101 | Rahul      |  Patil    | rahul@example.com  |  9000000001 | Pune     | ADMIN |         1 |             1 | 2026-12-16 20:06:04 |

| 110 | Sakshi     | Kulkarni  | sakshi@example.com | 9000000010  | Mumbai   | ADMIN |         1 |             2 | 2026-12-16 20:14:32 |

| 104 | Sneha      |  Joshi    | sneha@example.com  | 9000000004  | Nashik   | STAFF |         1 |             3 | 2026-12-16 20:08:54 |

+-----+------------+-----------+--------------------+-------------+----------+-------+-----------+---------------+---------------------+

9 rows in set (0.00 sec)



&#x20;**Q9. Display the five most recently added users based on their ID.**

mysql> select \* from Users order by id desc limit 5;

+-----+------------+-----------+--------------------+------------+----------+-------+-----------+---------------+---------------------+

| id  | first\_name | last\_name | email              | phone      | city     | role  | is\_active | department\_id | created\_at          |

+-----+------------+-----------+--------------------+------------+----------+-------+-----------+---------------+---------------------+

| 110 | Sakshi     | Kulkarni  | sakshi@example.com | 9000000010 | Mumbai   | ADMIN |         1 |             2 | 2026-12-16 20:14:32 |

| 109 | Aditya     | More      | aditya@example.com | 9000000009 | Pune     | STAFF |         1 |             1 | 2026-12-16 20:14:13 |

| 108 | Pooja      | Jadhav    | pooja@example.com  | 9000000008 | Kolhapur | STAFF |         1 |             5 | 2026-12-16 20:13:59 |

| 107 | Akash      | Kadam     | akash@example.com  | 9000000007 | Nagpur   | STAFF |         1 |             4 | 2026-12-16 20:13:48 |

| 106 | Neha       | Pawar     | neha@example.com   | 9000000006 | Pune     | STAFF |         1 |             1 | 2026-12-16 20:13:35 |

+-----+------------+-----------+--------------------+------------+----------+-------+-----------+---------------+---------------------+

5 rows in set (0.00 sec)



**Q10. Display the first name, last name and department name of all users along with their respective departments.**

mysql> select users.first\_name,users.last\_name,departments.department\_name from Users inner join departments ON users.department\_id = departments.department\_id;

+------------+-----------+-----------------+

| first\_name | last\_name | department\_name |

+------------+-----------+-----------------+

| Sneha      |  Joshi    | Finance         |

| Priya      |  Sharma   | HR              |

| Sakshi     | Kulkarni  | HR              |

| Rahul      |  Patil    | IT              |

| Amit       |  Deshmukh | IT              |

| Neha       | Pawar     | IT              |

| Aditya     | More      | IT              |

| Akash      | Kadam     | Marketing       |

| Pooja      | Jadhav    | Sales           |

+------------+-----------+-----------------+

9 rows in set (0.00 sec)



**Q11. Display the first name, last name and email of all users working in the IT department.**

mysql> SELECT users.first\_name,users.last\_name,users.email

&#x20;   -> FROM Users INNER JOIN Departments

&#x20;   -> ON users.department\_id = departments.department\_id

&#x20;   -> WHERE departments.department\_name = 'IT';

+------------+-----------+--------------------+

| first\_name | last\_name | email              |

+------------+-----------+--------------------+

| Rahul      |  Patil    | rahul@example.com  |

| Amit       |  Deshmukh | amit@example.com   |

| Neha       | Pawar     | neha@example.com   |

| Aditya     | More      | aditya@example.com |

+------------+-----------+--------------------+

4 rows in set (0.00 sec)



**Q12. Display the first name, last name and department location of all users working in departments located in Mumbai.**

mysql> SELECT users.first\_name,users.last\_name,departments.location

&#x20;   -> FROM Users INNER JOIN Departments

&#x20;   -> ON users.department\_id = departments.department\_id

&#x20;   -> WHERE departments.location = 'Mumbai';

+------------+-----------+----------+

| first\_name | last\_name | location |

+------------+-----------+----------+

| Priya      |  Sharma   | Mumbai   |

| Sakshi     | Kulkarni  | Mumbai   |

+------------+-----------+----------+

2 rows in set (0.00 sec)



**Q13. Display the first name, last name and department name of all users having the ADMIN role along with their respective departments.**

mysql> SELECT users.first\_name,users.last\_name,departments.department\_name

&#x20;   -> FROM Users INNER JOIN Departments

&#x20;   -> ON users.department\_id = departments.department\_id

&#x20;   -> WHERE users.role = 'ADMIN';

+------------+-----------+-----------------+

| first\_name | last\_name | department\_name |

+------------+-----------+-----------------+

| Sakshi     | Kulkarni  | HR              |

| Rahul      |  Patil    | IT              |

+------------+-----------+-----------------+

2 rows in set (0.00 sec)



**Q14. Display the first name, last name, user city and department name of all users belonging to Pune.**

mysql> SELECT users.first\_name,users.last\_name,users.city,

&#x20;   -> departments.department\_name FROM Users INNER JOIN Departments

&#x20;   -> ON users.department\_id = departments.department\_id

&#x20;   -> WHERE users.city = 'Pune';

+------------+-----------+------+-----------------+

| first\_name | last\_name | city | department\_name |

+------------+-----------+------+-----------------+

| Rahul      |  Patil    | Pune | IT              |

| Amit       |  Deshmukh | Pune | IT              |

| Neha       | Pawar     | Pune | IT              |

| Aditya     | More      | Pune | IT              |

+------------+-----------+------+-----------------+

4 rows in set (0.00 sec)



&#x20;**Q15. Display all users along with their department names, sorted alphabetically by department name**

mysql> SELECT users.\*, departments.department\_name FROM Users

&#x20;   -> INNER JOIN Departments ON users.department\_id = departments.department\_id

&#x20;   -> ORDER BY departments.department\_name ASC;

+-----+------------+-----------+--------------------+-------------+----------+-------+-----------+---------------+---------------------+-----------------+

| id  | first\_name | last\_name | email              | phone       | city     | role  | is\_active | department\_id | created\_at          | department\_name |

+-----+------------+-----------+--------------------+-------------+----------+-------+-----------+---------------+---------------------+-----------------+

| 104 | Sneha      |  Joshi    | sneha@example.com  | 9000000004  | Nashik   | STAFF |         1 |             3 | 2026-12-16 20:08:54 | Finance         |

| 102 | Priya      |  Sharma   | priya@example.com  | 9000000002  | Mumbai   | STAFF |         1 |             2 | 2026-12-16 20:08:25 | HR              |

| 110 | Sakshi     | Kulkarni  | sakshi@example.com | 9000000010  | Mumbai   | ADMIN |         1 |             2 | 2026-12-16 20:14:32 | HR              |

| 101 | Rahul      |  Patil    | rahul@example.com  |  9000000001 | Pune     | ADMIN |         1 |             1 | 2026-12-16 20:06:04 | IT              |

| 103 | Amit       |  Deshmukh | amit@example.com   | 9000000003  | Pune     | STAFF |         1 |             1 | 2026-12-16 20:08:38 | IT              |

| 106 | Neha       | Pawar     | neha@example.com   | 9000000006  | Pune     | STAFF |         1 |             1 | 2026-12-16 20:13:35 | IT              |

| 109 | Aditya     | More      | aditya@example.com | 9000000009  | Pune     | STAFF |         1 |             1 | 2026-12-16 20:14:13 | IT              |

| 107 | Akash      | Kadam     | akash@example.com  | 9000000007  | Nagpur   | STAFF |         1 |             4 | 2026-12-16 20:13:48 | Marketing       |

| 108 | Pooja      | Jadhav    | pooja@example.com  | 9000000008  | Kolhapur | STAFF |         1 |             5 | 2026-12-16 20:13:59 | Sales           |

+-----+------------+-----------+--------------------+-------------+----------+-------+-----------+---------------+---------------------+-----------------+

9 rows in set (0.00 sec)

