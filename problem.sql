-- Q1. Combine Two Tables

SELECT
    p.firstName,
    p.lastName,
    a.city,
    a.state
FROM Person AS p
LEFT JOIN Address AS a
    ON p.personId = a.personId;


-- Q2. Employees Earning More Than Their Managers

Select e.name as employee
from Employee as e
join Employee as m 
on e.managerId = m.id
where e.salary>m.salary;


-- Q3. Not Boring Movies

select *
from cinema
where id%2=1 and description !='boring'
order by rating desc;


-- Q4. Find Customer Referee

Select name
from Customer
where referee_id !=2
or referee_id is null;



-- Filtering & Aggregation

-- Q1. Customer Placing the Largest Number of Orders

select customer_number
from orders
group by customer_number
order by count(order_number) desc
limit 1;

-- Q2. Classes With at Least 5 Students

select class
from Courses
group by class
having count(student)>=5;

-- Q3. Monthly Transactions I

select DATE_FORMAT(trans_date, '%Y-%m')as month,
country,
count(*) as trans_count,
sum(state='approved') as approved_count,
sum(amount) as trans_total_amount,
sum(case when state = 'approved' then amount else 0 end)
as approved_total_amount
from Transactions
group by
DATE_FORMAT(trans_date, '%Y-%m'),
country;

-- Q4. User Activity for the Past 30 Days I

Select 
activity_date as day,
count(distinct user_id) as active_users
from Activity
where activity_date between '2019-06-28' and '2019-07-27'
group by activity_date;